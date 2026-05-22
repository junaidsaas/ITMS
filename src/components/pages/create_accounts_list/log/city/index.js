import React, { Component } from 'react';
import { Spin, Modal } from 'antd';
import { EditTwoTone } from '@ant-design/icons';
import DataTable from '../../../../externalComponents/andt-data-table-component';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';
import CityForm from '../../forms/city';

class CityLog extends Component {

  constructor(props) {
    super(props);
  this.state = {
    loader: false,
    modalVisible: false,
    data_update: {}
  }//End state
  }//End constructor

  getData = () => {
    this.setState({ loader: true });
    HTTP('get', '/listCreation/get/get_city_list').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ listData: res.data });
    });
  }//End function

  componentDidMount() { this.getData(); }//End componentDidMount

  render() {
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'Country',
        dataIndex: 'country',
        width: '12.5%',
        sorter: (a, b) => a.country.length - b.country.length,
      }, {
        title: 'Region',
        dataIndex: 'region',
        width: '12.5%',
        sorter: (a, b) => a.region.length - b.region.length,
      }, {
        title: 'City',
        dataIndex: 'city_name',
        width: '12.5%',
        sorter: (a, b) => a.city_name.length - b.city_name.length,
      }, {
        title: 'Abbreviation',
        dataIndex: 'city_abbr',
        width: '12.5%',
        sorter: (a, b) => a.city_abbr.length - b.city_abbr.length,
      }, {
        title: 'Description',
        dataIndex: 'city_desc',
        width: '40%',
        sorter: (a, b) => a.city_desc.length - b.city_desc.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Edit',
        dataIndex: 'status',
        align: 'center',
        width: '5%',
        render: (record, row) =>
          <div>
            <button className="btnToLink" onClick={() => this.setState({ data_update: { ...row }, modalVisible: true })}>
             {/* <Icon type="edit" theme="twoTone" className="fs-18" />  */}
              <EditTwoTone className="fs-18"/>
            </button>
          </div>
      }];
    const st = this.state;
    return (
      <div>
        <Spin tip="Loading..." spinning={st.loader}>
          <DataTable
            columns={columns}
            styleType={2}
            dataSource={st.listData}
            showSizeChanger={true}
            pagination={{ itemDetails: true, showOnSinglePage: true }}
            customFilter="true"
            customFilterLabel="Filter by"
            customFilterCol={[
              { label: 'Country', value: 'country' },
              { label: 'Region', value: 'region' },
              { label: 'City', value: 'city_name' },
              { label: 'Abbreviation', value: 'city_abbr' },
              { label: 'Description', value: 'city_desc' }
            ]}
          />
        </Spin>
        <Modal
          className="hide-footer"
          maskClosable={false}
          title="Edit City"
          visible={st.modalVisible}
          destroyOnClose={true}
          onOk={() => this.setState({ modalVisible: false })}
          onCancel={() => this.setState({ modalVisible: false })}
          footer={[]}
        >
          {st.modalVisible &&
            <CityForm
              responsive={true}
              updateData={this.state.data_update}
              closeModal={(e) => this.setState({ modalVisible: e })}
              resetRow={(e) => this.setState({ listData: ListService.resetRow(e, st.listData) })}
            />
          }
        </Modal>
      </div>
    )//End Return statement
  }//end End Render
  componentDidUpdate(prevProps) {
    if (prevProps.updateList !== this.props.updateList) {
      //console.log(this.props.updateList);
      this.setState({
        listData: ListService.resetList(this.props.updateList, this.state.listData)
      });
    }//end if condition
  }//End componentDidUpdate
}//End class

export default CityLog;
