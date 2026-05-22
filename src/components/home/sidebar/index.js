import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { Layout, Menu, Tooltip } from 'antd';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import { LoadArrLocalStorage } from '../../services';
// import NavigationHr from '../navigationHr';
// import ScreenLoader from '../../externalComponents/screen-loader';
import $ from 'jquery';
import './styles.less';

const { Sider } = Layout;
// const { SubMenu } = Menu;

class SiderMenu extends Component {
  constructor(props) {
    super(props);
    this.state = {
      collapsed: true,
      hideSideBar: false,
      collapseIcon: 'angle-double-left',
      menuArr: [
        {
          key: 1,
          link: 'createAccountsList',
          icon: 'clipboard-list',
          label: 'CL',
          toolTip: 'Create List'
        },
        {
          key: 2,
          link: 'createPackage',
          icon: 'file-medical',
          label: 'ANP',
          toolTip: 'Add New Package'
        },
        {
          key: 3,
          link: 'packageLog',
          icon: 'list',
          label: 'PL',
          toolTip: 'Package Log'
        },
        {
          key: 4,
          link: 'createItinerary',
          icon: 'map-marker-alt',
          label: 'ANI',
          toolTip: 'Add New Itinerary'
        },
        {
          key: 5,
          link: 'itineraryLog',
          icon: 'list',
          label: 'IL',
          toolTip: 'Itinerary Log'
        },
        {
          key: 6,
          link: 'generateLed',
          icon: 'pencil-ruler',
          label: 'GNL',
          toolTip: 'Generate New Led'
        },
        {
          key: 7,
          link: 'ledLog',
          icon: 'list',
          label: 'LL',
          toolTip: 'Led Log'
        }, {
          key: 8,
          link: 'createUser',
          icon: 'user-plus',
          label: 'Add',
          toolTip: 'Add new user'
        },
        {
          key: 9,
          link: 'usersLog',
          icon: 'list',
          label: 'Log',
          toolTip: 'User List'
        },
        {
          key: 10,
          link: 'usersPermission',
          icon: 'lock',
          label: 'Role',
          toolTip: 'User Permission'
        }
      ]
    }//End state
  }//End constructor
  toggle = () => {
    this.setState({ collapsed: !this.state.collapsed, }, () => {
      $('.toggleIconContainer').toggleClass('sideToggleActive');
    });
  };
  // toggleMobile = () => {
  //   if ($(window).width() < 476) {
  //     alert('asdf');
  //     this.setState({ collapsed: !this.state.collapsed, });
  //     $('.toggleIconContainer').toggleClass('sideToggleActive');
  //   }
  // }//End function
  toggleToHide = () => {

    // if (!this.state.collapsed) {
    //   this.toggle();
    // } else {
    this.setState({ hideSideBar: !this.state.hideSideBar }, () => {
      $('.sider').toggleClass('siderToCollapse');
      $('.toggleIconContainer').toggleClass('sideToggleHideActive');

      if (this.state.collapseIcon === 'angle-double-left') {
        this.setState({ collapseIcon: 'angle-double-right' });
      } else {
        this.setState({ collapseIcon: 'angle-double-left' });
      }//End if condition
    })
    // }//End if condition

  };
  // showDrawer = () => { this.setState({ visible: true, }); };
  // onClose = () => { this.setState({ visible: false, }); };

  showMenu = (drawer) => {
    let menu = null;
    if (this.props.stv.sideNavMenu) {
      menu = this.props.stv.sideNavMenu;
    } else {
      menu = LoadArrLocalStorage('sideMenu', false);//On refresh get from local storage
      menu = menu ? menu : 'overview';//On app first load set default
    }//End if condition

    //console.log(menu);
    // const onMobileType = (window.appType === 'mobile') ? true : false;
    var menuKeys = [];
    if (menu === 'overview') {
      menuKeys = [1, 2, 4, 6, 8];
    }//End if condition
    if (menu === 'createList') {
      menuKeys = [2, 4, 6, 8];
    }//End if condition
    if (menu === 'pk') {
      menuKeys = [2, 3];
    }//End if condition
    if (menu === 'it') {
      menuKeys = [4, 5];
    }//End if condition
    if (menu === 'gl') {
      menuKeys = [6, 7];
    }//End if condition
    if (menu === 'us') {
      menuKeys = [8, 9, 10];
    }//End if condition
    // if (drawer) {
    //   menuKeys = [1, 3, 6, 9, 11, 13, 15, 19];
    // }//End if condition

    return this.state.menuArr.map(item => {
      if (menuKeys.find(i => i === item.key)) {
        return (
          <Menu.Item key={item.link}>
            <Tooltip placement="right" title={this.state.collapsed ? item.toolTip : ''} >
              <NavLink exact to={`/${window.urlpk}/${item.link}`}>
                <i className={`las la-${item.icon}`} /> <span>{this.state.collapsed ? item.label : item.toolTip}</span>
              </NavLink>
            </Tooltip>
          </Menu.Item>
        )//End return
      } else {
        return false
      }//End if condition
    })//End map

  }//End function

  render() {
    const st = this.state;
    const stv_d = this.props.stv.brand;
    // const stv_ad = this.props.stv.app_data;
    return (
      <React.Fragment>
        {/* <div className="mobile-drawer-mask">asdf</div> */}
        <span className="toggleIconContainer">
          {/* <span className="iconContainer"> */}
          {st.collapsed && <i className={`toggleIconHide las la-${this.state.collapseIcon}`} onClick={this.toggleToHide} />}
          {/* <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}
          {!st.hideSideBar && <i className={`siderMenuTrigger trigger-desktop las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} />}
          {/* <i className="siderMenuTrigger trigger-mobile las la-bars" onClick={this.toggle} /> */}
          {/* <i className="siderMenuTrigger trigger-mobile las la-bars" onClick={() => this.setState({ mobileDrawerVisible: true })} /> */}
          {/* </span> */}
        </span>

        <Sider theme="light" className="sider" id="scroll-style-3" trigger={null} collapsible collapsed={this.state.collapsed}>
          {/* {($(window).width() <= 576) ? */}
          {/* <span className="mobileNavMenu"><NavigationHr mobileMenu={true} /></span> */}
          {/* : */}
          <div className="flexTopBottom">
            {/* <button onClick={() => this.setState({ mobileDrawerVisible: true })}>asdf</button> */}
            <div className="text-center">
              {/* <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}
              {/* <div className={(ud.current_level === '1' && ud.rec_btn_toggle_at_bar !== 'true') ? 'disabled-on-start' : ''}> */}
              {/* <div className="disabled-on-start"> */}
              <Menu theme="light" key={0} mode="inline">{this.showMenu()}</Menu>
              {/* </div> */}
            </div>
            {/* <i className={`siderMenuTrigger las ${this.state.collapsed ? 'la-angle-double-right' : 'la-angle-double-left'}`} onClick={this.toggle} /> */}
            <div>
              {/* <i className="siderMenuTrigger las la-search" onClick={this.showDrawer} /> */}
              <a href={stv_d.url} target="_blank" rel="noopener noreferrer">
                <img className="brand-icon" src={`${process.env.PUBLIC_URL}/img/${stv_d.icon}`} alt="Logo" />
              </a>
            </div>
          </div>
          {/* } */}
        </Sider>
      </React.Fragment>
    );
  }//End render
}//End class

export default connect(StoreGet)(SiderMenu);