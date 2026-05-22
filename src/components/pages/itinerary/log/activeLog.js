import React, { Component } from 'react';
import { withRouter } from "react-router";
import { Button, Modal, Tooltip, Popconfirm } from 'antd';
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, SaveArrLocalStorage, SortArrayById } from '../../../services';
import ListService from '../../create_accounts_list/itemService';
import ScreenLoader from '../../../externalComponents/screen-loader';
import ViewDetails from './viewDetails';

class ActiveItineraryLog extends Component {
  constructor(props) {
    super(props);
    this.state = {
      listData: [],
      getLoader: false,
      statusLoader: {},
      visibleDetailModal: false,
      viewDataId: ''
    }//End state
  }//End constructor

  changeStatus = (row) => {
    let statusLoader = this.state.statusLoader;
    statusLoader[row.id] = true;
    this.setState({ statusLoader });
    HTTP('get', '/itinerary/post/changeStatus/id/' + row.id + '/currentStatus/' + row.status).then(res => {
      statusLoader[row.id] = false;
      this.setState({ statusLoader });
      if (!res) { return false; }
      row.status = res.currentStatus;//Set new status
      this.setState({ listData: ListService.deleteRow(row, this.state.listData) });//Delete row from current log
      this.props.addInactiveData(row);//Update Inactive log list without get from db
    });
  }//End function

  render() {
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'IT Number',
        dataIndex: 'it_number',
        width: '10%',
        sorter: (a, b) => a.it_number.localeCompare(b.it_number),
      }, {
        title: 'Name',
        dataIndex: 'it_name',
        width: '15%',
        sorter: (a, b) => a.it_name.localeCompare(b.it_name),
      }, {
        title: 'Country',
        dataIndex: 'country',
        width: '10%',
        sorter: (a, b) => a.country.localeCompare(b.country),
      }, {
        title: 'Region',
        dataIndex: 'region',
        width: '10%',
        sorter: (a, b) => a.region.localeCompare(b.region),
      }, {
        title: 'Total Days',
        dataIndex: 'day_range',
        width: '10%',
        align: 'center',
        sorter: (a, b) => a.day_range.localeCompare(b.day_range),
      }, {
        title: 'Description',
        dataIndex: 'it_desc',
        width: '30%',
        sorter: (a, b) => a.it_desc.localeCompare(b.it_desc),
      }, {
        title: 'Action',
        align: 'center',
        width: '15%',
        render: (record, row) =>
          <ScreenLoader active={st.statusLoader[row.id]} inline={true} tip="Loading...">
            <Tooltip placement="left" title='Inactive Itinerary' mouseEnterDelay={0.5}>
              <Popconfirm placement="topRight" title="Are you sure to Inactive this Itinerary?" onConfirm={() => this.changeStatus(row)} okText="Yes" cancelText="No">
                <button className="btnToLink"><i className="fs-18 las la-times-circle link-color" /></button>
              </Popconfirm>
            </Tooltip>
            <i className="list_view_icon_sap las la-redo" />
            <Tooltip placement="left" title='View Details' mouseEnterDelay={0.5}>
              <button className="btnToLink" onClick={() =>
                this.setState({ viewDataId: row.id }, () => {
                  this.setState({ visibleDetailModal: true })
                })
              }><i className="fs-18 las la-table link-color" /></button>
            </Tooltip>
            <i className="list_view_icon_sap las la-redo" />
            <Tooltip placement="left" title='Edit' mouseEnterDelay={0.5}>
              <button className="btnToLink" onClick={() =>
                SaveArrLocalStorage(row.id, 'createItinerary')
              }><i className="fs-18 las la-edit link-color" /></button>
            </Tooltip>
          </ScreenLoader>
      }];
    const st = this.state;
    return (
      <React.Fragment>
        <ScreenLoader active={st.getLoader}>
          <DataTable
            columns={columns}
            styleType={2}
            dataSource={st.listData}
            showSizeChanger={true}
            pagination={{ itemDetails: true, showOnSinglePage: true }}
            customFilter="true"
            customFilterLabel="Filter by"
            customFilterCol={[
              { label: 'IT Number', value: 'it_number' },
              { label: 'Country', value: 'country' },
              { label: 'Region', value: 'region' },
              { label: 'Total Days', value: 'day_range' },
              { label: 'Description', value: 'it_desc' }
            ]}
          />
        </ScreenLoader>

        <Modal
          width={740}
          maskClosable={false}
          className="hide-footer"
          centered={true}
          title={"Itinerary Detail (Active)"}
          visible={st.visibleDetailModal}
          onOk={() => this.setState({ visibleDetailModal: false })}
          onCancel={() => this.setState({ visibleDetailModal: false })}
          footer={[
            <Button key={1} onClick={() => this.setState({ visibleDetailModal: false })}>Close</Button>,
          ]}
        >
          <ViewDetails id={st.viewDataId} />
        </Modal>
      </React.Fragment>
    );//End return
  }//End render

  componentDidMount() {
    this.setState({ getLoader: true });
    HTTP('get', '/itinerary/get/getActiveList').then(res => {
      //console.log(res);
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.setState({ listData: res.data });
    });
  }//End componentDidMount
  componentDidUpdate(prevProps) {
    if (prevProps.updateList !== this.props.updateList) {
      //console.log(this.props.updateList);
      this.setState({
        listData: SortArrayById(ListService.resetList(this.props.updateList, this.state.listData)).reverse()
      });
    }//end if condition
  }//End componentDidUpdate
}//End class

export default withRouter(ActiveItineraryLog);