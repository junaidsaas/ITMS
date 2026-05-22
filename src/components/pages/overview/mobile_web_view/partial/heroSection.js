import React, { Component } from 'react'
import { Avatar } from 'antd';
import { UserOutlined, LoadingOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import StoreGet from '../../../../../store/get';
import StorePost from '../../../../../store/post';

class WebViewHeroSection extends Component {
  render() {
    const dt = this.props.stv.ud;
    const dtc = this.props.data;
    const loader = this.props.loader;
    return (
      <div className="hero-section">
        <div className="hero-bg-color">
          <div className="profile-section">
            <Avatar className="profile-img" size={100} icon={<UserOutlined />} src={`${window.domainPath}/uploads/user_profiles/${dt.profileImage}`} />
            <h2>{dt.first_name ? (dt.first_name + ' ' + dt.last_name) : '-'}</h2>
            <p>{dt.role}</p>
          </div>
          <div className="info-section">
            {loader ? <span className="custom-loader"><LoadingOutlined /> &nbsp; Loading, Please wait...</span> :
              <table width="100%" className="text-center">
                <tbody>
                  <tr>
                    <td width="33.3%"><span>PO Pending <br /><b>{dtc.poPendingCount}</b></span></td>
                    <td width="33.3%"><span>SO Pending <br /><b>{dtc.soPendingCount}</b></span></td>
                    <td width="33.3%"><span>Total Pending <br /><b>{dtc.totalPending}</b></span></td>
                  </tr>
                </tbody>
              </table>
            }
          </div>
        </div>
      </div>
    )//End return
  }//End render
}//Enc class
export default connect(StoreGet, StorePost)(WebViewHeroSection);