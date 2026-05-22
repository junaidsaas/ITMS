import React, { Component } from 'react';
import { Row, Col, Form, Button, Alert } from 'antd';
import { AntInput, AntFileUpload } from '../../../externalComponents/antd-fields';
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, LoadArrLocalStorage,GetObjectFromArr } from '../../../services';
import ListService from '../../create_accounts_list/itemService';
import PageTitle from '../../mutual/pageTitle';
import ScreenLoader from '../../../externalComponents/screen-loader';

class PackageForm extends Component {
  state = {
    getLoader: false,
    postLoader: false,
    recentDataLoader: true,
    recentData: [],
    regionLoader: false,
    cityLoader: false,
    data: {},
    daysRangeArr: [],
    multiDataSelect: {}
  }//End state
  formRef = React.createRef();

  getData = () => {
    let id = this.props.match.params.id ? LoadArrLocalStorage(this.props.match.params.id) : '';
    // let id = '1';
    this.setState({ getLoader: true });
    HTTP('get', '/itinerary/get/index/' + id).then(res => {
      this.setState({ getLoader: false });
      if (!res) { return false; }
      this.formRef.current.setFieldsValue({ 'it_number': res.data.it_number });
      this.getRecentData();
      this.setState({ data: res.data }, () => {
        //Set fields value on load
        if (res.data.form_data) {
          this.setState({ data: { ...this.state.data, region: res.data.region, city: res.data.city } }, () => {
            this.createDaysRange(res.data.form_data.day_range);
            this.formRef.current.setFieldsValue(res.data.form_data);
          })
        }//End if condition
      });
    });
  }//End function

  getRegionByCountry = (country_id) => {
    this.setState({ regionLoader: true });
    HTTP('get', '/itinerary/get/getRegionByCountry/country_id/' + country_id).then(res => {
      this.setState({ regionLoader: false });
      if (!res) { return false; }
      this.setState({ data: { ...this.state.data, region: res.data } }, () => {
        this.formRef.current.setFieldsValue({ region_ref_id: '' })
        //Reset all multiple Fields
        let multiFields = {};
        for (let i = 0; i < this.formRef.current.getFieldValue('day_range'); i++) {
          multiFields[`city_ref_id%${i}`] = '';
          multiFields[`attraction%${i}`] = '';
        }//End for loop
        this.formRef.current.setFieldsValue(multiFields);
      });
    });
  }//End function

  getCityByRegion = (region_id) => {
    this.setState({ cityLoader: true });
    HTTP('get', '/itinerary/get/getCityByRegion/region_id/' + region_id).then(res => {
      this.setState({ cityLoader: false });
      if (!res) { return false; }
      this.setState({ data: { ...this.state.data, city: res.data } });
      //Reset all multiple Fields
      let multiFields = {};
      for (let i = 0; i < this.formRef.current.getFieldValue('day_range'); i++) {
        multiFields[`city_ref_id%${i}`] = '';
        multiFields[`attraction%${i}`] = '';
      }//End for loop
      this.formRef.current.setFieldsValue(multiFields);
    });
  }//End function

  createDaysRange = (rangeInNumber) => {
    let arr = [];
    for (let i = 0; i < rangeInNumber; i++) { arr.push(true); }
    this.setState({ daysRangeArr: arr });
  }//End function

  onChangeMultiField = (e, name) => {
    let k = this.state.multiDataSelect;
    // if (!k[index]) { k[index] = {}; }
    k[name] = e;
    this.setState({ multiDataSelect: k });
  }//End function

  submitForm = (values) => {
    // values.multiFields = JSON.stringify(this.state.multiDataSelect);
    this.setState({ postLoader: true });
    HTTP('post', '/itinerary/post/', values).then(res => {
      this.setState({ postLoader: false });
      if (!res) { return false; }
      this.formRef.current.resetFields();
      this.setState({ daysRangeArr: [] })
      this.formRef.current.setFieldsValue({ 'it_number': res.it_number });
      if (this.props.match.params.id) {
        this.props.history.push(process.env.PUBLIC_URL + '/e/itineraryLog');
      }else{
        values.region = GetObjectFromArr(values.region_ref_id, 'value', this.state.data.region).label;
        this.setState({ recentData: ListService.resetList(values, this.state.recentData) });
      }//End if condition
    });
    //   }//End if condition
    // });//End form properties
  }//End function

  getRecentData = () => {
    this.setState({ recentDataLoader: true });
    HTTP('get', '/itinerary/get/recentData/').then(res => {
      this.setState({ recentDataLoader: false });
      if (!res) { return false; }
      // console.log(res);
      this.setState({ recentData: res.data });
    });
  }//End function

  render() {
    const st = this.state;
    const columns = [
      {
        title: 'IT Number',
        dataIndex: 'it_number',
        width: '20%',
        sorter: (a, b) => a.it_number.localeCompare(b.it_number),
      }, {
        title: 'Name',
        dataIndex: 'it_name',
        width: '30%',
        sorter: (a, b) => a.it_name.localeCompare(b.it_name),
      }, {
        title: 'Region',
        dataIndex: 'region',
        width: '30%',
        sorter: (a, b) => a.region.localeCompare(b.region),
      }, {
        title: 'Total Days',
        dataIndex: 'day_range',
        width: '20%',
        align: 'center',
        sorter: (a, b) => a.day_range.localeCompare(b.day_range),
      }];
    // const fp = this.formRef.current && this.formRef.current;
    return (
      <React.Fragment>
        <PageTitle
          titleIcon="las la-map-marker-alt"
          titleSpan="Add New"
          titleHeading="Itinerary"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { iconLas: 'las la-map-marked-alt', label: 'Itinerary' },
            { iconLas: 'las la-map-marker-alt', label: 'Add New Itinerary' }
          ]}
        />

        <Row gutter={window.rowGutter}>
          <Col lg={12} md={12} sm={12} xs={24}>
            <div className="container">
              <ScreenLoader active={st.getLoader}>
                <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.submitForm}>
                  <AntInput name="id" containerClassName="dis-none-imp" noRequired={true} />
                  <Row gutter={window.rowGutter}>
                    <Col lg={8} md={8} sm={12} xs={24}>
                      <AntInput name="it_number" label="Itinerary Number" disabled />
                    </Col>
                    <Col lg={16} md={16} sm={12} xs={24}>
                      <div className="m-t-20"><Alert message="Auto Generated Itinerary Number" type="info" showIcon /></div>
                    </Col>
                    <Col lg={8} md={8} sm={12} xs={24}>
                      <AntInput name="it_name" label="Itinerary Name" />
                    </Col>
                    <Col lg={16} md={16} sm={12} xs={24}>
                      <AntInput name="it_desc" label="Description" />
                    </Col>
                    <Col lg={8} md={8} sm={12} xs={24}>
                      <AntInput type="select" name="country_ref_id" label="Country" options={st.data.country} onChange={(e) => this.getRegionByCountry(e)} />
                    </Col>
                    <Col lg={8} md={8} sm={12} xs={24}>
                      <AntInput type="select" name="region_ref_id" label="Region" options={st.data.region} loading={st.regionLoader} onChange={(e) => this.getCityByRegion(e)} />
                    </Col>
                    <Col lg={8} md={8} sm={12} xs={24}>
                      <AntInput type="number" step={0} className="hide-arrow" name="day_range" label="Days Range" onChange={(e) => this.createDaysRange(e)} />
                    </Col>
                  </Row>
                  {(st.daysRangeArr.length > 0) && <div className="inner-multi-container">
                    {st.daysRangeArr.map((i, k) => {
                      return (
                        <Row gutter={window.rowGutter} key={k}>
                          <Col lg={8} md={8} sm={12} xs={24}>
                            <span className="text-label">Days {k + 1}</span>
                            <AntInput name={`id%${k}`} containerClassName="dis-none-imp" noRequired={true} />
                          </Col>
                          <Col lg={8} md={8} sm={12} xs={24}>
                            <AntInput type="select" name={`city_ref_id%${k}`} label="City" options={st.data.city} loading={st.cityLoader} onChange={(e) => this.onChangeMultiField(e, `city_ref_id%${k}`)} />
                          </Col>
                          <Col lg={8} md={8} sm={12} xs={24}>
                            <AntInput type="select" name={`attraction%${k}`} label="Attraction" options={[
                              { value: 'attraction_summer', label: 'Summer' },
                              { value: 'attraction_winter', label: 'Winter' },
                            ]} onChange={(e) => this.onChangeMultiField(e, `attraction%${k}`)} />
                          </Col>
                          {/* <Col lg={6} md={8} sm={12} xs={24}>{JSON.stringify(GetObjectFromArr(fp.getFieldValue(`city_ref_id%${k}`), 'value', st.data.city)[fp.getFieldValue(`attraction%${k}`)])}</Col> */}
                        </Row>
                      )
                    })}
                  </div>
                  }
                  {!(st.daysRangeArr.length > 0) && <hr className="hr-1" />}
                  <div className="flex-r-m m-t-20">
                    <Button size="large" htmlType="submit" type="primary" loading={this.state.postLoader}>
                      {this.props.match.params.id ? 'Update' : 'Add Itinerary'}
                    </Button>
                  </div>
                </Form>
              </ScreenLoader>
            </div>
          </Col>
          <Col lg={12} md={12} sm={12} xs={24}>
            <div className="container">
            <b>Recent Itinerary</b>
                <hr className="hr-2" />
              <ScreenLoader active={st.recentDataLoader}>
                <DataTable
                  columns={columns}
                  styleType={2}
                  dataSource={st.recentData}
                  pagination={false}
                />
              </ScreenLoader>
            </div>
          </Col>
        </Row>
      </React.Fragment>
    )//End return
  }//End render
  componentDidMount() { this.getData(); }//End ComponentDidMount
}//End class
export default PackageForm;