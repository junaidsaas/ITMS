import React, { Component } from 'react';
import { Row, Col, Form, Button } from 'antd';
import { AntInput } from '../../../../externalComponents/antd-fields';
import { HTTP } from '../../../../services';

class TransportForm extends Component {
  constructor(props) {
    super(props);
  this.state = {
    loader: false,
    data: null
  }//End state
  }//End constructor
  formRef = React.createRef();
  submitForm = (values) => {
    // e.preventDefault();
    // this.formRef.current.validateFields((err, values) => {
    //   if (!err) {
        this.setState({ loader: true });
        HTTP('post', '/listCreation/post/post_transport', values).then(res => {
          this.setState({ loader: false });
          if (!res) { return false; }
          this.formRef.current.resetFields();
          if (this.state.data) {
            //Update Transport
            this.props.closeModal(false);
            this.props.resetRow(values);//Reset row in log and do not get whole list from server
          } else {
            //Add transport
            values.id = res.id;
            this.props.addTransportData(values);//Update log list without get from db
            this.props.closeModal && this.props.closeModal();
          }//End if condition
        });
    //   }//End if condition
    // });//End form properties
  }//End function

  render() {
    // const fp = this.formRef.current;
    const prr = this.props.responsive;
    return (
      <div>
        <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.submitForm}>
          <AntInput name="id" containerClassName="dis-none-imp"  noRequired={true} />
          <Row gutter={10}>
            <Col lg={prr ? 12 : 4} md={12} sm={12} xs={24}>
              <AntInput name="transport_name" label="Transport Name"  placeholder="e.g. Kabuli Check Peas" />
            </Col>
            <Col lg={prr ? 12 : 4} md={12} sm={12} xs={24}>
              <AntInput name="transport_abbr" label="Abbreviation"  placeholder="e.g. KCP" />
            </Col>
            <Col lg={prr ? 24 : 12} md={prr ? 24 : 18} sm={prr ? 24 : 16} xs={24}>
              <AntInput name="transport_desc" label="Description"  placeholder="Type description (Optional)" noRequired="true" />
            </Col>
            <Col lg={prr ? 24 : 4} md={prr ? 24 : 6} sm={prr ? 24 : 8} xs={24}>
              {prr && <hr />}
              <Button className="btn_label_space btn_side_by_side w-full" htmlType="submit" type="primary" loading={this.state.loader}>
                {this.state.data ? 'Update' : 'Add'} Transport
              </Button>
            </Col>
          </Row>
        </Form>
      </div>
    );//End return
  }//End render

  componentDidMount() {
    var row = this.props.updateData;
    if (row) {
      var updateData = {
        id: row.id,
        transport_name: row.transport_name,
        transport_abbr: row.transport_abbr,
        transport_desc: row.transport_desc
      }
      this.setState({ data: updateData }, () => { this.formRef.current.setFieldsValue(this.state.data); });
    }//End if condition
  }//End componentDidMount

}//End class

export default TransportForm;