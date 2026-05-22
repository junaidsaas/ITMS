import React, { Component } from 'react';
import { Row, Col, Form, Button } from 'antd';
import UploadImage from '../../../externalComponents/andt-upload-and-crop-image-component'
import { AntInput } from '../../../externalComponents/antd-fields';
import RecentUsers from '../widget/recent_users';
import { HTTP } from '../../../services';
import PageTitle from '../../mutual/pageTitle';
import ScreenLoader from '../../../externalComponents/screen-loader';

import '../styles.less';

class UserForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      btnLoader: false,
      roleListArr: [],
      statusListArr: [],
      companyListArr: [],
      branchListArr: [],
      updateStatus: false,
      refreshRecentUserWidget: false,
      profileOldImgName: '',
      profileImageCurrent: '',
      profileImageNew : ''
    }//End state
  }//End constructor
  formRef = React.createRef();

  submitForm = (values) => {
    this.state.profileOldImgName && (values.profileOldImgName = this.state.profileOldImgName);
    this.state.profileImageNew && (values.profileImageCurrent = this.state.profileImageNew);
    this.setState({ btnLoader: true });
    HTTP('post', '/usersManagement/post/addUser', values).then(res => {
      //console.log(values);
      this.setState({ btnLoader: false });
      if (!res) { return false; }
      if (this.state.updateStatus) {
        this.props.history.push(`/${window.urlpk}/usersLog`);
      } else {
        this.formRef.current.resetFields();
        this.setState({ refreshRecentUserWidget: true });
      }//End if condition
    });
  }//End function

  getRoles = () => {
    this.setState({ loader: true });
    HTTP('get', '/usersManagement/get/').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({
        'roleListArr': res.data,
        'statusListArr': res.status_data,
        'companyListArr': res.company_data
      }, () => {
        if(res.company_data.length === 1){
          this.getBranch([res.company_data[0].value]);        
        }
      });
    });
  }//End function

  getBranch = (companyIdArr) => {
    let comList = this.state.companyListArr;
    let branchListArr = [];
    this.setState({ branchListArr: [] });
    //Get Branches from all selected company
    companyIdArr.forEach(companyId => {
      for (let i = 0; i < comList.length; i++) {
        if (companyId === comList[i].value && comList[i].branches) { comList[i].branches.forEach(element => { branchListArr.push(element); }); }//End if condition
      }//End for loop
    });
    this.setState({ branchListArr: branchListArr }, () => {
      //Remove specific branches from field after unselect a company
      let branch_ref_id = this.formRef.current.getFieldValue('branch_ref_id');
      if (branch_ref_id) {
        let selectedBranch = []
        branchListArr.forEach(v => { if (branch_ref_id.includes(v.value)) { selectedBranch.push(v.value); } });//End foreach
        this.formRef.current.setFieldsValue({ branch_ref_id: selectedBranch });
      }//End if condition
    });
  }//End function

  getUserData = (id) => {
    this.setState({ loader: true });
    HTTP('get', '/usersManagement/get/userData/id/' + id).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.formRef.current.setFieldsValue(res.data);
      this.getBranch(res.data.company_ref_ids);
      this.setState({ profileOldImgName: res.data.profileImage, profileImageCurrent: res.data.profileImageCurrent });
    });
  }//End function

  render() {
    const st = this.state;
    const moreThenOneCompany = (st.companyListArr.length > 1);
    const moreThenOneBranch = (st.branchListArr.length > 1);
    // console.log(st.companyListArr);
    // console.log(st.branchListArr);
    return (
      <div>
        <PageTitle
          titleIcon="las la-user-plus"
          titleSpan="Create"
          titleHeading="New User"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-user-plus', label: 'Users Management' },
            { iconLas: 'las la-plus', label: 'Create New User' }
          ]}
        />
        <Row gutter={window.rowGutter}>
          <Col lg={19} md={18} sm={24} xs={24}>
            <div className="container">
              <ScreenLoader active={st.loader}>
                <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.submitForm}>
                  <div className="user-form-container">
                    <div className="profile-img">
                      <UploadImage defaultImageUrl={st.profileImageNew ? st.profileImageNew : st.profileImageCurrent} onChange={(e) => this.setState({ profileImageNew: e })} type="image" imageType="square" />
                    </div>
                    <div className="form-field">
                      <AntInput name="id" containerClassName="hidden-field" noRequired={true} />
                      {/* <h3 className="sep-heading-first">Personal Details</h3> */}
                      <Row gutter={window.rowGutter}>
                        <Col lg={8} md={24} sm={24} xs={24}>
                          <AntInput label="Full name" name="full_name" placeholder="Please type first name" />
                        </Col>
                        <Col lg={8} md={12} sm={24} xs={24}>
                          <AntInput label="Email" type="email" name="email" placeholder="Please type email" />
                        </Col>
                        <Col lg={8} md={12} sm={24} xs={24}>
                          <AntInput label="Contact Number" name="contact_number" placeholder="Please contact number" noRequired={true} />
                        </Col>
                        {/* <Col lg={24} md={24}>
                          <AntInput label="Address" name="address" placeholder="Please address here" noRequired={true} />
                        </Col> */}
                      </Row>
                      {/* <h3 className="sep-heading-second">App Details</h3> */}
                      <Row gutter={window.rowGutter}>
                        {moreThenOneCompany &&
                          <Col lg={moreThenOneBranch ? 8 : 16} md={24} sm={24} xs={24}>
                            <AntInput type="select" mode="multiple-responsive" label="Select Company" name="company_ref_ids" options={st.companyListArr} onChange={(e) => this.getBranch(e)} filter={true} />
                          </Col>
                        }
                        {moreThenOneBranch &&
                          <Col lg={moreThenOneCompany ? 8 : 16} md={24} sm={24} xs={24}>
                            <AntInput type="select" mode="multiple-responsive" label="Select Branch" name="branch_ref_ids" options={st.branchListArr} filter={true} />
                          </Col>
                        }
                        <Col lg={moreThenOneCompany ? 8 : (moreThenOneBranch ? 8 : 24)} md={12} sm={24} xs={24}>
                          <AntInput type="select" label="Role" name="role" options={st.roleListArr} filter={true} />
                        </Col>
                        <Col lg={8} md={12} sm={24} xs={24}>
                          <AntInput type="select" label="Account Status" name="status" placeholder="Please select user role" options={st.statusListArr} filter={true} />
                        </Col>
                        <Col lg={8} md={12} sm={24} xs={24}>
                          <AntInput label="Username" name="username" placeholder="Please type username" />
                        </Col>
                        <Col lg={8} md={12} sm={24} xs={24}>
                          <AntInput type="password" label="Password" name="password" placeholder="Please type password" />
                        </Col>
                      </Row>
                    </div>
                  </div>
                  <hr className="hr-1" /><br />
                  <div className="text-right">
                    <Button size="large" type="primary" htmlType="submit" loading={this.state.btnLoader}>
                      {this.state.updateStatus ? 'Update User' : 'Add New User'}
                    </Button>
                  </div>
                </Form>
              </ScreenLoader>
            </div>
          </Col>
          <Col lg={5} md={6} sm={24} xs={24}>
            <RecentUsers reset={this.state.refreshRecentUserWidget} />
          </Col>
        </Row>

      </div >
    );//End return
  }//End render
  componentDidMount() {
    this.getRoles();
    if (this.props.match.params.id) {
      this.setState({ updateStatus: true }, () => {
        this.getUserData(this.props.match.params.id);
      });
    }//End if condition

  }// End componentDidMount
}//End class

export default UserForm;