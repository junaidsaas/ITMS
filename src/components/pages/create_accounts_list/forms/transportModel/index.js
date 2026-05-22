import React, { Component } from 'react';
import { Row, Col, Form, Button } from 'antd';
import { AntInput } from '../../../../externalComponents/antd-fields';
import { HTTP } from '../../../../services';
import ListService from '../../itemService';


class TransportModelForm extends Component {

  constructor(props) {
    super(props);
    this.state = {
      loader: false,
      transport_list: [],
    }//End state
  }//End constructor
  formRef = React.createRef();
  getTransportData = () => {
    this.setState({ loader: true });
    HTTP('get', '/listCreation/get/get_transport_list/list_dropdown/true').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ transport_list: res.data });
    });
  }//End function

  submitForm = (values) => {
    // e.preventDefault();
    // this.formRef.current.validateFields((err, values) => {
    //   if (!err) {
    this.setState({ loader: true });
    HTTP('post', '/listCreation/post/post_transport_model', values).then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.formRef.current.resetFields();

      //Getting transport updated name by transport id as value-----------//
      var transport_list = this.state.transport_list;
      var dataIndex = transport_list.findIndex(x => x.value === values.transport_ref_id);
      values.transport = transport_list[dataIndex].label;
      //---------------------------------------------------------//

      if (this.state.data) {
        //Update transport
        this.props.closeModal(false);
        this.props.resetRow(values);//Reset row in log and do not get whole list from server
      } else {
        //Add transport
        values.id = res.id;
        this.props.addTransportModelData(values);//Update log list without get from db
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
              <AntInput filter={true} type="select" label="Transport" name="transport_ref_id" options={st.transport_list} loading={st.loader} />
            </Col>
            <Col lg={prr ? 8 : 4} md={8} sm={12} xs={24}>
              <AntInput name="vehicle_model" label="Vehicle Model" placeholder="e.g. 60-62" />
            </Col>
            <Col lg={prr ? 8 : 4} md={8} sm={12} xs={24}>
              <AntInput name="no_of_people" label="No Of People" placeholder="e.g. 60/62" />
            </Col>
            <Col lg={prr ? 24 : 8} md={prr ? 24 : 16} sm={prr ? 24 : 16} xs={24}>
              <AntInput name="model_desc" label="Description" placeholder="Type description (Optional)" noRequired="true" />
            </Col>
            <Col lg={prr ? 24 : 4} md={prr ? 24 : 8} sm={prr ? 24 : 8} xs={24}>
              {prr && <hr />}
              <Button className="btn_label_space btn_side_by_side w-full" htmlType="submit" type="primary" loading={this.state.loader}>
                {this.state.data ? 'Update' : 'Add'} Transport Model
              </Button>
            </Col>
          </Row>
        </Form>
      </div>
    );//End return
  }//End render

  componentDidMount() {
    this.getTransportData();
    var row = this.props.updateData;
    if (row) {
      var updateData = {
        id: row.id,
        transport_ref_id: row.transport_ref_id,
        vehicle_model: row.vehicle_model,
        no_of_people: row.no_of_people,
        model_desc: row.model_desc
      }
      this.setState({ data: updateData }, () => { this.formRef.current.setFieldsValue(this.state.data); });
    }//End if condition

  }//End componentDidMount

  componentDidUpdate(prevProps) {
    if (prevProps.updatedTransportList !== this.props.updatedTransportList) {
      let newTransport = this.props.updatedTransportList;
      // console.log(newTransport);
      newTransport = { value: newTransport.id, label: newTransport.transport_name };
      this.setState({
        transport_list: ListService.resetList(newTransport, this.state.transport_list)
      });
    }//end if condition
  }//End componentDidUpdate


}//End class

export default TransportModelForm;