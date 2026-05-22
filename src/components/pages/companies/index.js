import React, { Component } from 'react';
import PageTitle from '../mutual/pageTitle';
import CompanyForm from './form';
import CompanyLog from './log';


class Companies extends Component {
  acceptMethods(method) {
    // Parent stores the method that the child passed
    this.loadData = method;
  }
  render() {
    return (
      <div>
        <PageTitle
          titleIcon="las la-industry"
          titleSpan="Add"
          titleHeading="Company(s)"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-boxes', label: 'Others' },
            { iconLas: 'las la-industry', label: 'Add Company(s)' }
          ]}
        />
        <div className="container">
          <CompanyForm loadData={() => this.loadData()} />
          <CompanyLog shareMethods={this.acceptMethods.bind(this)} loadData={() => this.loadData()} />
        </div>
      </div>
    )//End Return statement
  }//end End Render
}//End class

export default Companies;
