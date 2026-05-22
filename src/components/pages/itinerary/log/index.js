import React, { Component } from 'react';
import { Tabs } from 'antd';
import PageTitle from '../../mutual/pageTitle';
import ActiveLog from './activeLog';
import InActiveLog from './inActiveLog';

const { TabPane } = Tabs;

class PackageForm extends Component {
  state = {
    addActive: {},
    addInactive: {}
  }
  render() {
    return (
      <React.Fragment>
        <PageTitle
          titleIcon="las la-list"
          titleSpan="Itinerary"
          titleHeading="Log"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-map-marked-alt', label: 'Itinerary' },
            { iconLas: 'las la-list', label: 'Itinerary Log' }
          ]}
        />
        <div className="container">
          <Tabs type="card" defaultActiveKey="1">
            <TabPane tab={<span><i className="las la-check-circle success-color" /> Active List</span>} key={1}>
              <ActiveLog addInactiveData={(e) => this.setState({ addInactive: e })} updateList={this.state.addActive}/>
            </TabPane>
            <TabPane tab={<span><i className="las la-times-circle pending-color" /> Inactive List</span>} key={2}>
              <InActiveLog addActiveData={(e) => this.setState({ addActive: e })} updateList={this.state.addInactive}/>
            </TabPane>
          </Tabs>
        </div>
      </React.Fragment>
    )//End return
  }//End render
}//End class
export default PackageForm;