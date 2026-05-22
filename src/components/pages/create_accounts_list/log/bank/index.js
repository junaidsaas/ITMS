import React, { Component } from 'react';
import { Spin, Modal } from 'antd';
import { EditTwoTone } from '@ant-design/icons';
import DataTable from '../../../../externalComponents/andt-data-table-component';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';
import BankForm from '../../forms/bank';

class BankLog extends Component {

  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      modalVisible: false,
      singleCompany: false,
      data_update: {}
    }//End state
  }//End constructor

  getData = () => {
    this.setState({ loader: true });
    HTTP('get', '/listCreation/get/get_bank_list').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      //console.log(res);
      this.setState({ listData: res.data, singleCompany: res.singleCompany });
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
        title: 'Bank',
        dataIndex: 'ac_name',
        width: '25%',
        sorter: (a, b) => a.ac_name.length - b.ac_name.length,
      }, {
        title: 'Abbreviation',
        dataIndex: 'ac_abbr',
        width: '25%',
        sorter: (a, b) => a.ac_abbr.length - b.ac_abbr.length,
      }, {
        title: 'Description',
        dataIndex: 'description',
        width: '40%',
        sorter: (a, b) => a.description.length - b.description.length,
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
    if (!st.singleCompany) {
      columns.splice(1, 0, {
        title: 'Company',
        dataIndex: 'company_name',
        width: '16.66%',
        sorter: (a, b) => a.company_name.length - b.company_name.length,
      });
      columns[2]['width'] = '16.66%';
      columns[3]['width'] = '16.66%';
    }//End if condition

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
              { label: 'Company', value: 'company_name' },
              { label: 'Bank', value: 'ac_name' },
              { label: 'Abbreviation', value: 'ac_abbr' },
              { label: 'Description', value: 'description' }
            ]}
          />
        </Spin>
        <Modal
          className="hide-footer"
          maskClosable={false}
          title="Edit Bank"
          visible={st.modalVisible}
          onOk={() => this.setState({ modalVisible: false })}
          onCancel={() => this.setState({ modalVisible: false })}
          footer={[]}
        >
          {st.modalVisible &&
            <BankForm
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

export default BankLog;
