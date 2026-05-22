import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { TableOutlined } from '@ant-design/icons';
import { Row, Col, Button, Menu, Dropdown, Spin, Modal, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP } from '../../../services';
import PageTitle from '../../mutual/pageTitle';
import ScreenLoader from '../../../externalComponents/screen-loader';
import ViewDetails from './viewDetails';
import "../styles.less";

class UserLog extends Component {
  constructor(props) {
    super(props)
    this.state = { approvedLoader: {}, getDataLoader: false, listData: [], modalVisible: false, userViewData: [] };
  }//End constructor

  getData = () => {
    this.setState({ getDataLoader: true });
    HTTP('get', '/usersManagement/get/usersList').then(res => {
      //console.log(res);
      this.setState({ getDataLoader: false });
      if (!res) { return false; }
      this.setState({ listData: res.data });
    });
  }//End function


  approvedUnapproved = () => {
    let id = this.state.userViewData.id;
    let uvd = this.state.userViewData;
    // console.log(this.state.userViewData);
    this.setState({ approvedLoader: { 'id': id } });
    HTTP('get', '/usersManagement/post/approveAccount/id/' + id + '/status/' + (uvd.approve_status || 'false') + '/fullName/' + uvd.first_name + ' ' + uvd.last_name + '/email/' + uvd.email).then(res => {
      this.setState({ approvedLoader: { 'id': false } });
      if (!res) { return false; }
      this.getData();
    });
  }//End function


  showConfirm = () => {
    let th = this;
    let approve_status = this.state.userViewData.approve_status;
    Modal.confirm({
      title: `Do you want to ${approve_status ? 'unapproved' : 'approve'} this user?`,
      content: `When clicked the OK button, this user ${approve_status ? 'could not login' : 'will able to login'}.`,
      onOk() {
        th.approvedUnapproved();
      },
      onCancel() { },
    });
  }//End function

  componentDidMount() {
    this.getData();
  }//End componentDidMount

  render() {
    const st = this.state;
    const menu = (
      <Menu className="list-dropdown">
        <Menu.Item key="0"><button className="btnToLink btaColor w-full" onClick={() => this.setState({ modalVisible: true })}><i className="las la-eye" /> View Details</button></Menu.Item>
        {/* {AccessControl(8) &&  */}
        <Menu.Item key="1" ubac_id={8}><NavLink exact to={`/${window.urlpk}/createUser/${this.state.userViewData.id}`}><i className="las la-user-edit" /> Edit User</NavLink></Menu.Item>
        <Menu.Item key="2" ubac_id={8} onClick={() => this.showConfirm()}>
          {this.state.userViewData.approve_status ?
            <span><i className="las la-exclamation-triangle" /> Unapproved</span> :
            <span><i className="las la-clipboard-check" /> Approve</span>
          }
        </Menu.Item>
        {/* } */}
      </Menu>
    );
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      }, {
        title: 'Img',
        dataIndex: 'profileImage',
        width: '5%',
        align: 'center',
        render: (text, row) =>
          <Avatar src={text} size="small" icon={<UserOutlined />} />

      }, {
        title: 'Full Name',
        dataIndex: 'first_name',
        width: '17%',
        sorter: (a, b) => a.first_name.length - b.first_name.length,
        render: (text, row) =>
          <button className="btnToLink w-full text-left" onClick={() => this.setState({ userViewData: row, modalVisible: true })}>{row.first_name} {row.last_name}</button>
      }, {
        title: 'Email Address',
        dataIndex: 'email',
        width: '22%',
        sorter: (a, b) => a.email.length - b.email.length,
      }, {
        title: 'Role',
        dataIndex: 'role_name',
        width: '11%',
        sorter: (a, b) => a.role_name.length - b.role_name.length,
      }, {
        title: 'Contact Number',
        dataIndex: 'contact_number',
        width: '14%',
        sorter: (a, b) => a.contact_number - b.contact_number,
        render: (text) =>
          <div>
            {text ? text : '-'}
          </div>
      }, {
        title: 'Account Status',
        dataIndex: 'status_name',
        width: '10%',
        sorter: (a, b) => a.status_name.length - b.status_name.length,
      }, {
        title: 'Approve',
        dataIndex: 'approve_status',
        width: '8%',
        align: 'center',
        sorter: (a, b) => a.approve_status.length - b.approve_status.length,
        render: (record, row) =>
          <div className="m-t-2">
            {this.state.approvedLoader.id === row.id ?
              <ScreenLoader active={true} inline={true} tip={"Loading..."} />
              :
              <i className={`fs-20 las la-${record ? 'check-circle success-color' : 'exclamation-circle pending-color'}`} />
            }
          </div>
      }, {
        title: 'Action',
        dataIndex: 'status',
        width: '8%',
        align: 'center',
        render: (record, row) =>
          <div>
            <Dropdown overlay={menu} trigger={['click']} placement="bottomRight">
              <Button size="small" onClick={() => this.setState({ userViewData: row })}><TableOutlined /> <i className="las la-caret-down p-l-3"></i></Button>
            </Dropdown>
          </div>
      }];
    return (
      <div>
        <PageTitle
          titleIcon="las la-list"
          titleSpan="Users"
          titleHeading="Log"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-user-plus', label: 'Users Management' },
            { iconLas: 'las la-list', label: 'Users Log' }
          ]}
        />
        <div className="container">
          <Row gutter={40}>
            <Col lg={24} md={24} sm={24} xs={24}>
              <Spin tip="Loading..." spinning={this.state.getDataLoader}>
                <DataTable
                  columns={columns}
                  styleType={2}
                  dataSource={this.state.listData}
                  showSizeChanger={true}
                  filter="true"
                  filterCol={["key", "first_name", "username", "contact_number", "role_name"]}
                  pagination={{ itemDetails: true }}
                />
              </Spin>
            </Col>
          </Row>


          <Modal
            width={940}
            maskClosable={false}
            title={st.userViewData.first_name + " " + st.userViewData.last_name}
            visible={st.modalVisible}
            onOk={() => this.setState({ modalVisible: false })}
            onCancel={() => this.setState({ modalVisible: false })}
            footer={[
              <Button key={1} onClick={() => this.setState({ modalVisible: false })}>Close</Button>,
            ]}
          >
            <ViewDetails data={st.userViewData} />
          </Modal>


        </div>
      </div>
    );
  }
}

export default UserLog;