import React, { Component } from 'react'
import { withRouter } from "react-router";
import { NavLink } from 'react-router-dom';
import { Menu } from 'antd';
import { HTTP, SaveArrLocalStorage } from '../../services';
import { connect } from 'react-redux';
import StorePost from '../../../store/post';
import './styles.less';

const { SubMenu } = Menu;

class NavigationOther extends Component {

  signOut = () => {
    this.props.history.push(process.env.PUBLIC_URL + '/login');
    localStorage.removeItem(window.appLocalStorage);
    setTimeout(() => { this.props.post_stv('profile_data', null); }, 1000);
    HTTP('get', '/login/get/signOut').then(res => { })//End http service
  }//End function

  setSideNav = e => {
    SaveArrLocalStorage(e, false, 'sideMenu');
    this.props.post_stv('sideNavMenu', e);
  };

  render() {
    const sh = this.props.showHide ? () => this.props.showHide() : undefined;
    return (
      <div className="setting_dropdown_antd">
        <Menu onClick={sh}>
          <Menu.Item key={1}>
            <NavLink exact to={`/${window.urlpk}/viewProfile`} onClick={() => this.setSideNav('overview')}><i className="las la-user fs-18" ></i> &nbsp;View Profile</NavLink>
          </Menu.Item>
          {/* <SubMenu key={2} className="sub_menu_icon_text" title={<React.Fragment><i className="sub_menu_icon las la-user-plus fs-18" />  &nbsp;Users Management</React.Fragment>} onClick={() => this.setSideNav('userManagement')}>
            <Menu.Item key={2.1} >
              <NavLink exact to={`/${window.urlpk}/createUser`} className="p-r-16-imp"><i className="las la-plus fs-18"></i> &nbsp;Create New User</NavLink>
            </Menu.Item>
            <Menu.Item key={2.2} >
              <NavLink exact to={`/${window.urlpk}/usersLog`} className="p-r-16-imp"><i className="las la-list fs-18"></i> &nbsp;Users Log</NavLink>
            </Menu.Item>
            <Menu.Item key={2.3} >
              <NavLink exact to={`/${window.urlpk}/usersPermission`} className="p-r-16-imp"><i className="las la-unlock fs-18"></i> &nbsp;Users Permission</NavLink>
            </Menu.Item>
          </SubMenu> */}
          <Menu.Item key={3} >
            <NavLink exact to={`/${window.urlpk}/resetPassword`} onClick={() => this.setSideNav('overview')}><i className="las la-key fs-18"></i> &nbsp;Reset Password</NavLink>
          </Menu.Item>
          {/* <Menu.Item key={5} >
            <NavLink exact to={`/${window.urlpk}/settings`} className="p-r-16-imp"><i className="las la-cog fs-18"></i> &nbsp;Settings</NavLink>
          </Menu.Item> */}
          {/* {!window.webviewMobile &&
            <Menu.Item key={6} >
              <a href="https://paktrips.innotechcloud.online/mobile-app-v1.apk" rel="noopener noreferrer" download>
                <i className="lab la-android fs-18"></i> &nbsp; Download APK
              </a>
            </Menu.Item>
          } */}
          {/* <Menu.Divider /> */}
          <Menu.Item key={7} onClick={this.signOut}><i className="las la-sign-out-alt fs-18"></i> &nbsp;Sign Out</Menu.Item>
        </Menu>
      </div>
    )//End return
  }//End render
}//End class
export default connect('', StorePost)(withRouter(NavigationOther));