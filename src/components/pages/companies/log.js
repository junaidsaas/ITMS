import React, { Component } from 'react';
import { Spin, Modal, Tooltip, Popconfirm, Button } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import StorePost from '../../../store/post';
import DataTable from '../../externalComponents/andt-data-table-component';
import { HTTP, GetUserData, SetUserData } from '../../services';
import CompanyForm from './form';
import ViewDetails from './partial/viewDetails';

class CompaniesLog extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      viewModal: false,
      editModal: false,
      viewDetailModal: false,
      viewData: {},
      dataUpdate: {},
      showImgModal: false,
      imageUrl: '',
      defaultLoader: {},
      viewSelectDefaultBranchModal: false,
      selectedCompanyRow: '',
      selectedCompanyBranches: ''
    }//End state
  }//End constructor

  getData = () => {
    this.setState({ loader: true });
    HTTP('get', '/companies/get/getData').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ listData: res.data });
    });
  }//End function

  componentDidMount() {
    this.props.shareMethods(this.getData.bind(this));//Share method to parent
    this.getData();
  }//End componentDidMount


  makeDefaultCompany = (row, branchId) => {
    //If there are more then one branch then select it
    if (!branchId && row.branches_ref_ids && row.branches_ref_ids.split(',').length > 1) {
      this.setState({ viewSelectDefaultBranchModal: true, selectedCompanyRow: row, selectedCompanyBranches: JSON.parse(row.branches_data) });
      return false;
    }//End if condition
    this.setState({ viewSelectDefaultBranchModal: false });
    let com_ref_id = row.id;
    let brc_ref_id = (branchId ? branchId : '1');
    let defaultLoader = this.state.defaultLoader;
    defaultLoader[row.id] = true;
    this.setState({ defaultLoader });
    HTTP('post', '/companies/post/makeDefault/com_ref_id/' + com_ref_id + '/brc_ref_id/' + brc_ref_id).then(res => {
      defaultLoader[row.id] = false;
      this.setState({ defaultLoader });
      if (!res) { return false; }
      this.getData();
      //Update default company============//
      row = { ...row };
      row.company_logo = row.company_logo ? (res.logo_path + row.company_logo) : '';
      let userUpdatedData = GetUserData();
      userUpdatedData.defaultCompany = row;
      this.props.post_stv('ud', userUpdatedData);
      SetUserData(userUpdatedData);
      //===================================//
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
        title: 'Default',
        dataIndex: 'is_default',
        align: 'center',
        width: '5%',
        render: (record, row) =>
          <div>
            {row.is_default ?
              <i className="default-btn success-color las la-check-circle" />
              :
              (st.defaultLoader[row.id] ? <SyncOutlined spin /> :
                <Popconfirm
                  title={<span>Are you sure to make {row.company_name} as default company?</span>}
                  onConfirm={() => this.makeDefaultCompany(row)}
                  okText="Yes"
                  cancelText="No"
                  placement="right"
                >
                  <Tooltip placement="bottom" title="Click to make it default">
                    <button className="btnToLink">
                      <i className="default-btn dim-color las la-check-circle" />
                    </button>
                  </Tooltip>
                </Popconfirm>
              )}
          </div>
      }, {
        title: 'Company Name',
        dataIndex: 'company_name',
        width: '16%',
        sorter: (a, b) => a.company_name.length - b.company_name.length,
      }, {
        title: 'Phone',
        dataIndex: 'company_phone',
        width: '10%',
        sorter: (a, b) => a.company_phone.length - b.company_phone.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Mobile',
        dataIndex: 'company_mobile',
        width: '10%',
        sorter: (a, b) => a.company_mobile.length - b.company_mobile.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Email',
        dataIndex: 'company_email',
        width: '19%',
        sorter: (a, b) => a.company_email.length - b.company_email.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Address',
        dataIndex: 'company_address',
        width: '23%',
        sorter: (a, b) => a.company_address.length - b.company_address.length,
        render: (record, row) => <div>{record ? record : '-'}</div>
      }, {
        title: 'Logo',
        dataIndex: 'company_logo',
        align: 'center',
        width: '5',
        render: (record, row) =>
          <div>
            {record ?
              <span>
                <button className="btnToLink link-color w-full" onClick={() => this.setState({ showImgModal: true, imageUrl: `${window.domainPath}/uploads/companies_logo/${record}` })}>View</button>
              </span>
              :
              <div className="text-center"><i className="la la-exclamation-circle pending-color fs-18" /></div>
            }
          </div>
      }, {
        title: 'Action',
        dataIndex: 'status',
        align: 'center',
        width: '7%',
        render: (record, row) =>
          <div>
            <button className="btnToLink btaColor" onClick={() => this.setState({ viewData: row, viewDetailModal: true })}><i className="fs-18 las la-table link-color" /></button>
            <i className="list_view_icon_sap las la-redo" />
            <button className="btnToLink btaColor" onClick={() => this.setState({ dataUpdate: row, editModal: true })}><i className="fs-18 las la-edit link-color" /></button>
          </div>
      }];
    const st = this.state;
    return (
      <div className="company-container">
        <hr className="hr-1 m-b-16" />
        <Spin tip="Loading..." spinning={st.loader}>
          <DataTable
            columns={columns}
            styleType={2}
            dataSource={st.listData}
            showSizeChanger={true}
            filter="true"
            pagination={{ itemDetails: true }}
          />
        </Spin>


        <Modal
          width={window.gjModalWidth}
          className="hide-footer edit-company-modal"
          maskClosable={false}
          title="Edit Company"
          visible={st.editModal}
          onOk={() => this.setState({ editModal: false })}
          onCancel={() => this.setState({ editModal: false })}
          footer={[]}
        >
          {st.editModal &&
            <CompanyForm
              responsive={true}
              updateData={this.state.dataUpdate}
              closeModal={(e) => this.setState({ editModal: e })}
              loadData={() => this.props.loadData()}
            />
          }
        </Modal>

        <Modal
          width={window.gjModalWidth}
          className="hide-footer"
          maskClosable={false}
          title="View Company Info"
          visible={st.viewDetailModal}
          onOk={() => this.setState({ viewDetailModal: false })}
          onCancel={() => this.setState({ viewDetailModal: false })}
          footer={[]}
        >
          <ViewDetails data={st.viewData} />
        </Modal>

        <Modal
          width={window.gjModalWidthSmall}
          className="hide-footer"
          maskClosable={false}
          title={`Select Default Branch for ${st.selectedCompanyRow.company_name}`}
          visible={st.viewSelectDefaultBranchModal}
          onOk={() => this.setState({ viewSelectDefaultBranchModal: false })}
          onCancel={() => this.setState({ viewSelectDefaultBranchModal: false })}
          footer={[]}
        >
          <table width="100%" border="0" className="gjEntryTable">
            <thead>
              <tr>
                <th width="10%">Default</th>
                <th width="50%">Company Name</th>
                <th width="20%">Phone Number</th>
                <th width="20%">Mobile Number</th>
              </tr>
            </thead>
            <tbody>
              {st.selectedCompanyBranches && Object.keys(st.selectedCompanyBranches.branch).map((item, i) => {
                return (
                  <tr key={i}>
                    <td align="center">

                      <Popconfirm
                        title={<span>Are you sure to make this branch as default?</span>}
                        onConfirm={() => this.makeDefaultCompany(st.selectedCompanyRow, st.selectedCompanyBranches.id[i + 1])}
                        okText="Yes"
                        cancelText="No"
                        placement="right"
                      >
                        <Tooltip placement="left" title="Click to make it default">
                          <Button size='small'>Default</Button>
                        </Tooltip>
                      </Popconfirm>

                    </td>
                    <td style={{ textAlign: 'left' }}>&nbsp;{st.selectedCompanyBranches.branch[i + 1]}</td>
                    <td style={{ textAlign: 'center' }}>{st.selectedCompanyBranches.phone_number[i + 1]}</td>
                    <td style={{ textAlign: 'center' }}>{st.selectedCompanyBranches.mobile_number[i + 1]}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Modal>

        <Modal
          width={window.gjModalWidth}
          className="hide-footer show-image-modal"
          maskClosable={false}
          title="Edit Company"
          visible={st.showImgModal}
          onOk={() => this.setState({ showImgModal: false })}
          onCancel={() => this.setState({ showImgModal: false })}
          footer={[]}
        >
          <img style={{ maxWidth: '300px' }} src={st.imageUrl} alt="" />
        </Modal>


      </div>
    )//End Return statement
  }//end End Render
}//End class

export default connect(StoreGet, StorePost)(CompaniesLog);