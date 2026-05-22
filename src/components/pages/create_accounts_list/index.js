import React, { Component } from 'react';
import { Tabs } from 'antd';
// import { HTTP, } from '../../services';
import PageTitle from '../mutual/pageTitle';
import CountryForm from './forms/country';
import CountryLog from './log/country';
import RegionForm from './forms/region';
import RegionLog from './log/region';
import CityForm from './forms/city';
import CityLog from './log/city';
import TransportForm from './forms/transport';
import TransportLog from './log/transport';
import TransportModelForm from './forms/transportModel';
import TransportModelLog from './log/transportModel';
import TransportFuelForm from './forms/transportFuel';
import TransportFuelLog from './log/transportFuel';
import BankForm from './forms/bank';
import BankLog from './log/bank';
import GeneralBankForm from './forms/generalBank';
import GeneralBankLog from './log/generalBank';


const { TabPane } = Tabs;

class Overview extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      addCountry: {},
      addRegion: {},
      addCity: {},
      addTransport: {},
      addBank: {},
      addGeneralBank: {}
    }//End state
  }//End constructor


  render() {
    return (
      <div>
        <PageTitle
          titleIcon="las la-clipboard-list"
          titleSpan="Create"
          titleHeading="Account List"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            // { iconLas: 'las la-sitemap', label: 'Accounts' },
            { iconLas: 'las la-clipboard-list', label: 'Create Account List' }
          ]}
        />
        <div className="container">
          <Tabs type="card" defaultActiveKey="1" >

            <TabPane tab={<span><i className="las la-cubes" /> Country</span>} key="1">
              <CountryForm addCountryData={(e) => this.setState({ addCountry: e })} />
              <CountryLog updateList={this.state.addCountry} />
            </TabPane>

            <TabPane tab={<span><i className="lab la-codepen" /> Region</span>} key="2">
              <RegionForm addRegionData={(e) => this.setState({ addRegion: e })} updatedCountryList={this.state.addCountry} />
              <RegionLog updateList={this.state.addRegion} />
            </TabPane>

            <TabPane tab={<span><i className="lab la-codepen" /> City</span>} key="3">
              <CityForm addCityData={(e) => this.setState({ addCity: e })} updatedCountryList={this.state.addCountry} />
              <CityLog updateList={this.state.addCity} />
            </TabPane>

            <TabPane tab={<span><i className="lab la-codepen" /> Transport</span>} key="4">
              <TransportForm addTransportData={(e) => this.setState({ addTransport: e })} />
              <TransportLog updateList={this.state.addTransport} />
            </TabPane>

            <TabPane tab={<span><i className="lab la-codepen" /> Transport Model</span>} key="5">
              <TransportModelForm addTransportModelData={(e) => this.setState({ addTransportModel: e })} updatedTransportList={this.state.addTransport} />
              <TransportModelLog updateList={this.state.addTransportModel} />
            </TabPane>

            <TabPane tab={<span><i className="lab la-codepen" /> Transport Fuel</span>} key="6">
              <TransportFuelForm addTransportFuelData={(e) => this.setState({ addTransportFuel: e })} updatedTransportList={this.state.addTransport} />
              <TransportFuelLog updateList={this.state.addTransportFuel} />
            </TabPane>

            <TabPane tab={<span><i className="las la-money-check" /> Company Bank</span>} key="7">
              <BankForm addBankData={(e) => this.setState({ addBank: e })} />
              <BankLog updateList={this.state.addBank} />
            </TabPane>

            <TabPane tab={<span><i className="las la-money-check" /> General Bank</span>} key="8">
              <GeneralBankForm addGeneralBankData={(e) => this.setState({ addGeneralBank: e })} />
              <GeneralBankLog updateList={this.state.addGeneralBank} />
            </TabPane>

          </Tabs>
        </div>
      </div>
    )//End Return statement
  }//end End Render
}//End class

export default Overview;
