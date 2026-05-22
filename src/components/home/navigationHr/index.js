import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'antd';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import StorePost from '../../../store/post';
import { SaveArrLocalStorage } from '../../services';
import './styles.css';

const { SubMenu } = Menu;

class NavigationHr extends Component {
  constructor(props) {
    super(props)
    this.state = { current: 'overview', };
  }//End constructor
  handleClick = e => {
    //console.log(e);
    let key = e.key.split('_')[0];
    SaveArrLocalStorage(key, false, 'sideMenu');
    this.props.post_stv('sideNavMenu', key);
    this.setState({ current: e.key });
  };

  render() {
    // const onMobileType = (window.appType === 'mobile' ? true : false);
    const mobileMenu = this.props.mobileMenu;
    const cd = this.props.closeDrawer ? () => this.props.closeDrawer() : undefined;
    return (
      <div>
        {/* <Menu className="box-nav" onClick={this.handleClick} defaultSelectedKeys={['1']} mode="horizontal"> */}
        <Menu key="main" className={mobileMenu ? "" : "box-nav"} onClick={this.handleClick} mode={mobileMenu ? "inline" : "horizontal"}>
          <Menu.Item key="overview">
            <NavLink onClick={cd} exact to={`/${window.urlpk}/overview`}><i className="las la-home" /> <span>Overview</span></NavLink>
          </Menu.Item>
          <Menu.Item key="createList">
            <NavLink onClick={cd} exact to={`/${window.urlpk}/createAccountsList`}><i className="las la-clipboard-list" /> <span>Create List</span></NavLink>
          </Menu.Item>
          <SubMenu key="itinerary" title={<span><i className="las la-map-marked-alt" /><span>Itinerary</span></span>}>
            <Menu.Item key="it_1"><NavLink onClick={cd} exact to={`/${window.urlpk}/createItinerary`}><i className="las la-map-marker-alt" /> <span>Add New Itinerary</span></NavLink></Menu.Item>
            <Menu.Item key="it_2"><NavLink onClick={cd} exact to={`/${window.urlpk}/itineraryLog`}><i className="las la-list" /> <span>Itinerary Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu key="package" title={<span><i className="las la-cube" /><span>Packages</span></span>}>
            <Menu.Item key="pk_1"><NavLink onClick={cd} exact to={`/${window.urlpk}/createPackage`}><i className="las la-file-medical" /> <span>Add New Package</span></NavLink></Menu.Item>
            <Menu.Item key="pk_2"><NavLink onClick={cd} exact to={`/${window.urlpk}/packageLog`}><i className="las la-list" /> <span>Packages Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu key="generateLed" title={<span><i className="las la-lightbulb" /><span>Led Generation</span></span>}>
            <Menu.Item key="gl_1"><NavLink onClick={cd} exact to={`/${window.urlpk}/generateLed`}><i className="las la-pencil-ruler" /> <span>Generate New Led</span></NavLink></Menu.Item>
            <Menu.Item key="gl_2"><NavLink onClick={cd} exact to={`/${window.urlpk}/ledLog`}><i className="las la-list" /> <span>Led Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu key="userManagement" title={<span><i className="las la-user-plus" /><span>Users</span></span>}>
            <Menu.Item key="us_1"><NavLink onClick={cd} exact to={`/${window.urlpk}/createUser`}><i className="las la-plus" /> <span>Create Users</span></NavLink></Menu.Item>
            <Menu.Item key="us_2"><NavLink onClick={cd} exact to={`/${window.urlpk}/usersLog`}><i className="las la-list" /> <span>Users Log</span></NavLink></Menu.Item>
            <Menu.Item key="us_3"><NavLink onClick={cd} exact to={`/${window.urlpk}/usersPermission`}><i className="las la-unlock" /> <span>Users Permission</span></NavLink></Menu.Item>
          </SubMenu>
          {/* <Menu.Item key="co">
            <NavLink onClick={cd} exact to={`/${window.urlpk}/companies`}><i className="las la-industry" /> <span>Company(s)</span></NavLink>
          </Menu.Item> */}
          {/* <SubMenu key="rep" title={<span><i className="las la-folder-open" /><span>Report</span></span>}>
            <Menu.Item key="rep_1"><NavLink onClick={cd} exact to={`/${window.urlpk}/reporting`}><i className="las la-file-pdf" /> <span>Reporting</span></NavLink></Menu.Item>
            <SubMenu key="rep_p1" title={<span><i className="las la-layer-group" /> <span>Groups</span></span>}>
              <Menu.Item key="rep_2"><NavLink onClick={cd} exact to={`/${window.urlpk}/reportingGroup`}><i className="las la-object-ungroup" /> <span>Create Group</span></NavLink></Menu.Item>
              <Menu.Item key="rep_3"><NavLink onClick={cd} exact to={`/${window.urlpk}/reportingAssignGroup`}><i className="las la-object-group" /> <span>Assign Group</span></NavLink></Menu.Item>
            </SubMenu>
            <SubMenu key="rep_p2" title={<span><i className="las la-table" /> <span>Column Presets</span></span>}>
              <Menu.Item key="rep_4"><NavLink onClick={cd} exact to={`/${window.urlpk}/reportingColumnPresets`}><i className="las la-columns" /> <span>Create Column Presets</span></NavLink></Menu.Item>
              <Menu.Item key="rep_5"><NavLink onClick={cd} exact to={`/${window.urlpk}/reportingColumnPresetsLog`}><i className="las la-th-list" /> <span>Column Presets Log</span></NavLink></Menu.Item>
            </SubMenu>
          </SubMenu> */}
        </Menu>
      </div>
    );//End return
  }//End render
}//End class

export default connect(StoreGet, StorePost)(NavigationHr);