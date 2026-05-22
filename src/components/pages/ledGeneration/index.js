import React, { Component } from 'react';
import PageTitle from '../mutual/pageTitle';


class PackageForm extends Component {
  render() {
    return (
      <React.Fragment>
        <PageTitle
          titleIcon="las la-pencil-ruler"
          titleSpan="Generate"
          titleHeading="New Led"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-lightbulb', label: 'Led Generation' },
            { iconLas: 'las la-pencil-ruler', label: 'Generate New Led' }
          ]}
        />
        <div className="container">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </div>
      </React.Fragment>
    )//End return
  }//End render
}//End class
export default PackageForm;