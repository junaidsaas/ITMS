import React, { Component } from 'react'
import WebViewHeroSection from './partial/heroSection';
import WebViewFormSection from './partial/formSection';
import { HTTP } from '../../../services';
import './styles.less';

class WebViewDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      getLoader: false,
      countData: {}
    }//End state
  }//End constructor
  render() {
    const st = this.state;
    return (
      <div className="mobile-webview-dashboard-container">
        <WebViewHeroSection data={st.countData} loader={st.getLoader} />
        <WebViewFormSection data={st.countData} loader={st.getLoader} />
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ getLoader: true });
    HTTP('get', '/overviewWebview/get').then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.setState({ countData: res.data });
    });
  }//End componentDidMount
}//Enc class
export default WebViewDashboard;