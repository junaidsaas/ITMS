import React, { Component } from 'react';
import { Spin, Modal } from 'antd';
import { EditTwoTone } from '@ant-design/icons';
import DataTable from '../../../../externalComponents/andt-data-table-component';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';
import TransportForm from '../../forms/transport';

class TransportLog extends Component {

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
    HTTP('get', '/listCreation/get/get_transport_list').then(res => {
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
      },
      {
        title: 'Transport Name',
        dataIndex: 'transport_name',
        width: '25%',
        sorter: (a, b) => a.transport_name.length - b.transport_name.length,
      }, {
        title: 'Abbreviation',
        dataIndex: 'transport_abbr',
        width: '25%',
        sorter: (a, b) => a.transport_abbr.length - b.transport_abbr.length,
      }, {
        title: 'Description',
        dataIndex: 'transport_desc',
        width: '40%',
        sorter: (a, b) => a.transport_desc.length - b.transport_desc.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Edit',
        dataIndex: 'status',
        align: 'center',
        width: '5%',
        render: (record, row) =>
          <div>
            <button className="btnToLink" onClick={() => this.setState({ data_update: { ...row }, modalVisible: true })}>
              {/* <Icon type="edit" theme="twoTone" className="fs-18" /> */}
              <EditTwoTone className="fs-18" />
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
              { label: 'Transport Name', value: 'transport_name' },
              { label: 'Abbreviation', value: 'transport_abbr' },
              { label: 'Description', value: 'transport_desc' }
            ]}
          />
        </Spin>
        <Modal
          className="hide-footer"
          maskClosable={false}
          title="Edit Transport"
          visible={st.modalVisible}
          destroyOnClose={true}
          onOk={() => this.setState({ modalVisible: false })}
          onCancel={() => this.setState({ modalVisible: false })}
          footer={[]}
        >
          {st.modalVisible &&
            <TransportForm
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
      this.setState({
        listData: ListService.resetList(this.props.updateList, this.state.listData)
      });
    }//end if condition
  }//End componentDidUpdate

}//End class

export default TransportLog;
