import React, { Component } from 'react';
import { Spin, Modal } from 'antd';
import { EditTwoTone } from '@ant-design/icons';
import DataTable from '../../../../externalComponents/andt-data-table-component';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';
import GeneralBankForm from '../../forms/generalBank';

class GeneralBankLog extends Component {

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
    HTTP('get', '/listCreation/get/get_general_bank_list').then(res => {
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
        title: 'Bank',
        dataIndex: 'bank_title',
        width: '25%',
        sorter: (a, b) => a.bank_title.length - b.bank_title.length,
      }, {
        title: 'Abbreviation',
        dataIndex: 'bank_abbr',
        width: '25%',
        sorter: (a, b) => a.bank_abbr.length - b.bank_abbr.length,
      }, {
        title: 'Description',
        dataIndex: 'bank_desc',
        width: '40%',
        sorter: (a, b) => a.bank_desc.length - b.bank_desc.length,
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
              { label: 'Bank Name', value: 'bank_title' },
              { label: 'Abbreviation', value: 'bank_abbr' },
              { label: 'Description', value: 'bank_desc' }
            ]}
          />
        </Spin>
        <Modal
          className="hide-footer"
          maskClosable={false}
          title="Edit Bank"
          visible={st.modalVisible}
          destroyOnClose={true}
          onOk={() => this.setState({ modalVisible: false })}
          onCancel={() => this.setState({ modalVisible: false })}
          footer={[]}
        >
          {st.modalVisible &&
            <GeneralBankForm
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

export default GeneralBankLog;
