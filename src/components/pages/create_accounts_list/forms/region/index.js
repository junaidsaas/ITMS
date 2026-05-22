import React, { Component } from 'react';
import { Row, Col, Form, Button } from 'antd';
import { AntInput } from '../../../../externalComponents/antd-fields';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';

class RegionForm extends Component {

  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      country_list: [],
    }//End state
  }//End constructor
  formRef = React.createRef();
  getCountryData = () => {
    this.setState({ loader: true });
    HTTP('get', '/listCreation/get/get_country_list/list_dropdown/true').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ country_list: res.data });
    });
  }//End function

  submitForm = (values) => {
    // e.preventDefault();
    // this.formRef.current.validateFields((err, values) => {
    //   if (!err) {
    this.setState({ loader: true });
    HTTP('post', '/listCreation/post/post_region', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.formRef.current.resetFields();

      //Getting country updated name by country id as value-----------//
      var country_list = this.state.country_list;
      var dataIndex = country_list.findIndex(x => x.value === values.country_ref_id);
      values.country = country_list[dataIndex].label;
      //---------------------------------------------------------//

      if (this.state.data) {
        //Update country
        this.props.closeModal(false);
        this.props.resetRow(values);//Reset row in log and do not get whole list from server
      } else {
        //Add country
        values.id = res.id;
        this.props.addRegionData(values);//Update log list without get from db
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
            <Col lg={prr ? 8 : 4} md={8} sm={24} xs={24}>
              <AntInput filter={true} type="select" label="Country" name="country_ref_id" options={st.country_list} loading={st.loader} />
            </Col>
            <Col lg={prr ? 8 : 4} md={8} sm={12} xs={24}>
              <AntInput name="region_name" label="Region Name" placeholder="e.g. 60-62" />
            </Col>
            <Col lg={prr ? 8 : 4} md={8} sm={12} xs={24}>
              <AntInput name="region_abbr" label="Abbreviation" placeholder="e.g. 60/62" />
            </Col>
            <Col lg={prr ? 24 : 8} md={prr ? 24 : 16} sm={prr ? 24 : 16} xs={24}>
              <AntInput name="region_desc" label="Description" placeholder="Type description (Optional)" noRequired="true" />
            </Col>
            <Col lg={prr ? 24 : 4} md={prr ? 24 : 8} sm={prr ? 24 : 8} xs={24}>
              {prr && <hr />}
              <Button className="btn_label_space btn_side_by_side w-full" htmlType="submit" type="primary" loading={this.state.loader}>
                {this.state.data ? 'Update' : 'Add'} Region
              </Button>
            </Col>
          </Row>
        </Form>
      </div>
    );//End return
  }//End render

  componentDidMount() {
    this.getCountryData();
    var row = this.props.updateData;
    if (row) {
      var updateData = {
        id: row.id,
        country_ref_id: row.country_ref_id,
        region_name: row.region_name,
        region_abbr: row.region_abbr,
        region_desc: row.region_desc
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

export default RegionForm;