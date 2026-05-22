import React, { Component } from "react";
import { withRouter } from "react-router";
import Loadable from 'react-loadable';
import { HashRouter, Route, Switch } from "react-router-dom";
import ScrollToTop from 'react-router-scroll-top'

import { connect } from 'react-redux';
import StoreGet from '../store/get';
import StorePost from '../store/post';

//Services Import
import { GetUserData, GetUserSetting } from './services';

//Importing Custom Components
import ScreenLoader from './externalComponents/screen-loader';
import SessionExpiredLoginScreen from './externalComponents/antd-session-expired-login-screen';


//Importing with loader
function Loading({ error }) { if (error) { console.log(error); return 'Oh nooess!'; } else { return <ScreenLoader loaderType="jellyBox" bgc="black" active={true} color="#fff" tip="Preparing Application" />; } }//End function

// //Importing Pages
const Overview = Loadable({ loader: () => import(/*webpackChunkName: 'overview'*/'./pages/overview'), loading: Loading });
const _404 = Loadable({ loader: () => import('./pages/404/404'), loading: Loading });

const CreateAccountsList = Loadable({ loader: () => import('./pages/create_accounts_list'), loading: Loading });
const PackagesForm = Loadable({ loader: () => import('./pages/packages'), loading: Loading });
const PackagesLog = Loadable({ loader: () => import('./pages/packages/log'), loading: Loading });
const ItineraryForm = Loadable({ loader: () => import('./pages/itinerary/form'), loading: Loading });
const ItineraryLog = Loadable({ loader: () => import('./pages/itinerary/log'), loading: Loading });
const LedGenerationForm = Loadable({ loader: () => import('./pages/ledGeneration'), loading: Loading });
const LedGenerationLog = Loadable({ loader: () => import('./pages/ledGeneration/log'), loading: Loading });
const CreateUser = Loadable({ loader: () => import('./pages/user_management/create_user'), loading: Loading });
const UsersLog = Loadable({ loader: () => import('./pages/user_management/log'), loading: Loading });
const UsersPermission = Loadable({ loader: () => import('./pages/user_management/permission'), loading: Loading });
const ViewProfile = Loadable({ loader: () => import('./pages/profile/view_profile'), loading: Loading });
const ResetPassword = Loadable({ loader: () => import('./pages/reset_password'), loading: Loading });
const Companies = Loadable({ loader: () => import('./pages/companies'), loading: Loading });

const Test = Loadable({ loader: () => import('./pages/test'), loading: Loading });
const Test2 = Loadable({ loader: () => import('./pages/test2'), loading: Loading });

class Routes extends Component {

  componentDidMount() {
    if (!localStorage.getItem(window.appLocalStorage)) {
      this.props.history.push(process.env.PUBLIC_URL + '/login');
    } else {
      let getUserData = GetUserData();
      if (!getUserData) {
        this.props.history.push(process.env.PUBLIC_URL + '/login');
        return false;
      }//End if condition
      this.props.post_stv('ud', GetUserData());
      this.props.post_stv('st', GetUserSetting());
      //console.log(GetUserData());
    }//End if condition
    this.interval = setInterval(() => {
      if (!localStorage.getItem(window.appLocalStorage)) {
        clearInterval(this.interval);
        this.props.history.push(process.env.PUBLIC_URL + '/login');
      }//End if condition
      if (window.sessionExpire === true) {
        this.props.post_stv('showLoginScreen', true);
      } else {
        this.props.post_stv('showLoginScreen', false);
      }//End if condition
    }, 1000);
  }//End componentDidMount

  render() {
    return (
      <div>
        <SessionExpiredLoginScreen show={this.props.stv.showLoginScreen} />
        <HashRouter>
          <div>
            <header>
              {/* Header */}
            </header>
            <div className="app-container">
              <ScrollToTop>
                <Switch>
                  <Route key="1" exact path={`${process.env.PUBLIC_URL}/`} component={Overview} />
                  <Route key="2" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createAccountsList`} component={CreateAccountsList}></Route>
                  <Route key="3" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createPackage`} component={PackagesForm}></Route>
                  <Route key="4" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createPackage/:id`} component={PackagesForm}></Route>
                  <Route key="5" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/packageLog`} component={PackagesLog}></Route>
                  <Route key="6" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createItinerary`} component={ItineraryForm}></Route>
                  <Route key="7" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createItinerary/:id`} component={ItineraryForm}></Route>
                  <Route key="8" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/itineraryLog`} component={ItineraryLog}></Route>
                  <Route key="9" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/generateLed`} component={LedGenerationForm}></Route>
                  <Route key="10" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/generateLed/:id`} component={LedGenerationForm}></Route>
                  <Route key="11" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/ledLog`} component={LedGenerationLog}></Route>
                  <Route key="12" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/overview`} component={Overview} />
                  <Route key="13" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createUser`} component={CreateUser}></Route>
                  <Route key="14" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/createUser/:id`} component={CreateUser}></Route>
                  <Route key="15" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/usersLog`} component={UsersLog}></Route>
                  <Route key="16" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/usersPermission`} component={UsersPermission}></Route>
                  <Route key="17" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/companies`} component={Companies}></Route>
                  <Route key="18" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/viewProfile`} component={ViewProfile}></Route>
                  <Route key="19" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/resetPassword`} component={ResetPassword}></Route>
                  <Route key="test" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/test`} component={Test}></Route>
                  <Route key="test2" exact path={`${process.env.PUBLIC_URL}/${window.urlpk}/test2`} component={Test2}></Route>
                  <Route key="i50404" path={`${process.env.PUBLIC_URL}/${window.urlpk}/*`} component={_404}></Route>
                </Switch>
              </ScrollToTop>
            </div>
            {/* Footer */}
          </div>
        </HashRouter>
      </div>
    )//End render
  }//End Render
}//End class

export default connect(StoreGet, StorePost)(withRouter(Routes));
