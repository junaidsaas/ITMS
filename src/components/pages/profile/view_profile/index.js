import React, { Component } from 'react';
import UploadImage from '../../../externalComponents/andt-upload-and-crop-image-component';
import ScreenLoader from '../../../externalComponents/screen-loader';
import { AntInput } from '../../../externalComponents/antd-fields';
import { connect } from 'react-redux';
import PageTitle from '../../mutual/pageTitle';
import StoreGet from '../../../../store/get';
import StorePost from '../../../../store/post';
import { HTTP, SetUserData, GetUserData } from '../../../services';
import { Form, Row, Col, Button, Timeline } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

import './styles.less';

class ViewProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      getLoader: false,
      updateLoader: false,
      data: {},
      profileImgUrl: ''
    }//End state
  }//End constructor
  formRef = React.createRef();
  updateProfile = (values) => {
    this.state.profileImgUrl && (values.profileImage = this.state.profileImgUrl);
    values.id = this.props.stv.ud.id;
    this.setState({ updateLoader: true });
    HTTP('post', '/profile/post', values).then(res => {
      this.setState({ updateLoader: false });
      if (!res) { return false; }
      //console.log(res);
      let userUpdatedData = { ...GetUserData(), ...res.data };
      this.props.post_stv('ud', userUpdatedData);
      SetUserData(userUpdatedData);
    });
  }//End function

  getUserData = () => {
    this.setState({ getLoader: true });
    HTTP('get', '/profile/get').then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      //console.log(res.data);
      this.setState({ data: res.data }, () => {
        let dt = this.props.stv.ud;
        this.formRef.current.setFieldsValue({
          full_name: dt.first_name + ' ' + dt.last_name,
          // gender: dt.gender,
          contact_number: dt.contact_number,
          email: dt.email
        });
      });
    });
  }//End function


  render() {
    // const fp = this.formRef.current;
    const dt = this.props.stv.ud;
    const pd = this.state.data;
    const st = this.state;
    // const profileImg = dt.profileImage ? `${window.domainPath}/uploads/user_profiles/${dt.profileImage}` : '';
    const profileImg = this.state.profileImgUrl ? this.state.profileImgUrl : `${window.domainPath}/uploads/user_profiles/${dt.profileImage}`;

    //console.log(dt);
    return (
      <React.Fragment>
        <PageTitle
          titleIcon="las la-user"
          titleSpan="User"
          titleHeading="Profile"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'User Profile' }
          ]}
        />
        <div className="profile-container">
          <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.updateProfile}>
            <Row gutter={window.rowGutter}>
              <Col lg={6} md={9} sm={24} xs={24} className="text-center">
                <div className="container">
                  <ScreenLoader active={st.getLoader}>
                    <UploadImage defaultImageUrl={profileImg} onChange={(e) => this.setState({ profileImgUrl: e })} type="image" imageType="circle" />
                    <h2>{dt.first_name ? (dt.first_name + ' ' + dt.last_name) : '-'}</h2>
                    <p>{dt.role}</p>
                  </ScreenLoader>
                </div>
              </Col>
              <Col lg={18} md={15} sm={24} xs={24}>
                <div className="container m-b-15">
                  <ScreenLoader active={st.getLoader}>
                    <Row gutter={window.rowGutter}>
                      <Col lg={8} md={8} sm={12} xs={24}>
                        <AntInput name="full_name" label="Full Name" />
                        <AntInput name="contact_number" label="Contact Number" />
                        <AntInput name="email" type="email" label="Email " />
                        <Button className="m-t-10 btn_side_by_side w-full" htmlType="submit" type="primary" loading={st.updateLoader}>Update</Button>
                      </Col>
                      <Col lg={8} md={8} sm={12} xs={24}>
                        <div className="info">
                          <h3>Login Details:-</h3>
                          <div>
                            <b>Current Login:</b>
                            <span>{pd.current_login ? pd.current_login : '-'}</span>
                          </div>
                          <div>
                            <b>Last Login:</b>
                            <span>{pd.last_login ? pd.last_login : '-'}</span>
                          </div>
                          <div>
                            <b>Second Last Login:</b>
                            <span>{pd.second_last_login ? pd.second_last_login : '-'}</span>
                          </div>
                        </div>
                      </Col>
                      <Col lg={8} md={8} sm={24} xs={24}>
                        <div className="total_trans">
                          <b>{pd.totalTransactions ? pd.totalTransactions : '0'}</b>
                          <span>Total Transactions / Entries</span>
                        </div>
                      </Col>
                    </Row>
                  </ScreenLoader>
                </div>

                <div className="container">
                  <ScreenLoader active={st.getLoader}>
                    <h3 className="text-center">Activity Timeline</h3>
                    <br />
                    <Timeline mode="alternate">
                      <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
                      <Timeline.Item color="green">Solve initial network problems 2015-09-01</Timeline.Item>
                      <Timeline.Item dot={<ClockCircleOutlined style={{ fontSize: '16px' }} />}>Sed ut perspiciatis unde omnis iste natus error</Timeline.Item>
                      <Timeline.Item color="red">Network problems being solved 2015-09-01</Timeline.Item>
                      <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
                      <Timeline.Item dot={<ClockCircleOutlined style={{ fontSize: '16px' }} />}>Technical testing 2015-09-01</Timeline.Item>
                    </Timeline>
                  </ScreenLoader>
                </div>
              </Col>
            </Row>
          </Form>
        </div>


      </React.Fragment>
    )//End Return statement
  }//end End Render
  componentDidMount() {
    this.getUserData();
  }//End componentDidMount
}//End class

export default connect(StoreGet, StorePost)(ViewProfile);