import React, { Component } from 'react';
import { Row, Col, Form, Button } from 'antd';
import { AntInput } from '../../../../externalComponents/antd-fields';
import ListService from '../../itemService';
import { HTTP } from '../../../../services';

class CityForm extends Component {

  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      loaderCountry: false,
      loaderRegion: false,
      country_list: [],
      region_list: [],
    }//End state
  }//End constructor
  formRef = React.createRef();

  getCountryData = () => {
    this.setState({ loaderCountry: true });
    HTTP('get', '/listCreation/get/get_country_list/list_dropdown/true').then(res => {
      this.setState({ loaderCountry: false });
      if (!res) { return false; }
      this.setState({ country_list: res.data });
    });
  }//End function

  getRegionData = (country_id) => {
    this.setState({ loaderRegion: true });
    HTTP('get', '/listCreation/get/get_region_list/country_id/' + country_id).then(res => {
      this.setState({ loaderRegion: false });
      if (!res) { return false; }
      this.setState({ region_list: res.data });
    });
  }//End function

  submitForm = (values) => {
    // e.preventDefault();
    // this.formRef.current.validateFields((err, values) => {
    //   if (!err) {
    this.setState({ loader: true });
    HTTP('post', '/listCreation/post/post_city', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.formRef.current.resetFields();

      //Getting country updated name by country id as value-----------//
      var country_list = this.state.country_list;
      var dataIndex = country_list.findIndex(x => x.value === values.country_ref_id);
      values.country = country_list[dataIndex].label;
      //---------------------------------------------------------//

      //Getting region updated name by region id as value-----------//
      var region_list = this.state.region_list;
      dataIndex = region_list.findIndex(x => x.value === values.region_ref_id);
      values.region = region_list[dataIndex].label;
      //---------------------------------------------------------//

      if (this.state.data) {
        //Update country
        this.props.closeModal(false);
        this.props.resetRow(values);//Reset row in log and do not get whole list from server
      } else {
        //Add country
        values.id = res.id;
        this.props.addCityData(values);//Update log list without get from db
        this.props.closeModal && this.props.closeModal();
      }//End if condition
    });
    //   }//End if condition
    // });//End form properties
  }//End function

  render() {
    // const fp = this.formRef.current;
    const prr = this.props.responsive;
    const st = this.state;
    return (
      <div>
        <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.submitForm}>
          <AntInput name="id" containerClassName="dis-none-imp" noRequired={true} />
          <Row gutter={10}>
            <Col lg={prr ? 12 : 4} md={12} sm={12} xs={24}>
              <AntInput filter={true} type="select" label="Country" name="country_ref_id" options={st.country_list} onChange={(e) => {
                this.getRegionData(e);
                this.formRef.current.setFieldsValue({ region_ref_id: '' })
              }} loading={st.loaderCountry} />
              <AntInput filter={true} type="select" label="Region" name="region_ref_id" options={st.region_list} loading={st.loaderRegion} />
            </Col>
            <Col lg={prr ? 12 : 4} md={12} sm={12} xs={24}>
              <AntInput name="city_name" label="City Name" placeholder="e.g. 60-62" />
              <AntInput name="city_abbr" label="Abbreviation" placeholder="e.g. 60/62" />
            </Col>
            <Col lg={prr ? 12 : 6} md={12} sm={12} xs={24}>
              <AntInput type="textarea" name="attraction_summer" style={{height:'113px'}} label="Attraction (Summer)" placeholder="e.g. 60/62" />
            </Col>
            <Col lg={prr ? 12 : 6} md={12} sm={12} xs={24}>
              <AntInput type="textarea" name="attraction_winter" style={{height:'113px'}} label="Attraction (Winter)" placeholder="e.g. 60/62" />
            </Col>
            <Col lg={prr ? 24 : 4} md={24} sm={24} xs={24}>
              <AntInput type="textarea" name="city_desc" style={{height:'60px'}} label="Description" placeholder="Type description (Optional)" noRequired="true" />
              <Button className="btn_side_by_side w-full" htmlType="submit" type="primary" loading={this.state.loader}>
                {this.state.data ? 'Update' : 'Add'} City
              </Button>
            </Col>
            <Col lg={prr ? 24 : 4} md={24} sm={24} xs={24}>
              {prr && <hr />}
            </Col>
          </Row>
        </Form>
        {!prr && <hr />}
      </div>
    );//End return
  }//End render

  componentDidMount() {
    this.getCountryData();
    var row = this.props.updateData;
    if (row) {
      this.getRegionData(row.country_ref_id);
      var updateData = {
        id: row.id,
        country_ref_id: row.country_ref_id,
        region_ref_id: row.region_ref_id,
        city_name: row.city_name,
        city_abbr: row.city_abbr,
        city_desc: row.city_desc
      }
      this.setState({ data: updateData }, () => { this.formRef.current.setFieldsValue(this.state.data); });
    }//End if condition

  }//End componentDidMount

  componentDidUpdate(prevProps) {
    if (prevProps.updatedCountryList !== this.props.updatedCountryList) {
      let newCountry = this.props.updatedCountryList;
      newCountry = { value: newCountry.id, label: newCountry.country_name };
      this.setState({
        country_list: ListService.resetList(newCountry, this.state.country_list)
      });
    }//end if condition
  }//End componentDidUpdate


}//End class

export default CityForm;