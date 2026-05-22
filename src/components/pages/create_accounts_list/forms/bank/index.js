import React, { Component } from 'react';
import { Row, Col, Form, Button, Spin } from 'antd';
import { AntInput } from '../../../../externalComponents/antd-fields';
import { HTTP } from '../../../../services';

class BankForm extends Component {
  constructor(props) {
    super(props);
  this.state = {
    loader: false,
    company_list: [],
    disableCompanyFieldFixed: false
  }//End state
  }//End constructor
  formRef = React.createRef();
  getCompanyData = (callBack = false) => {
    this.setState({ loader: true });
    HTTP('get', '/listCreation/get/get_company_list').then(res => {
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ company_list: res.data }, () => {
        callBack && callBack()
      });
    });
  }//End function

  submitForm = (values) => {
    // e.preventDefault();
    // this.formRef.current.validateFields((err, values) => {
    //   if (!err) {
        this.setState({ loader: true });

        //If there is a one company then set it default
        if (this.state.company_list.length === 1) { values.company_ref_id = this.state.company_list[0].value; }

        HTTP('post', '/listCreation/post/post_bank', values).then(res => {
          this.setState({ loader: false });
          if (!res) { return false; }
          this.formRef.current.resetFields();

          //Getting company updated name by company id as value-----------//
          var company_list = this.state.company_list;
          var dataIndex = company_list.findIndex(x => x.value === values.company_ref_id);
          values.company_name = company_list[dataIndex].label;
          //---------------------------------------------------------//

          if (this.state.data) {
            //Update company
            this.props.closeModal(false);
            this.props.resetRow(values);//Reset row in log and do not get whole list from server
          } else {
            //Add company
            values.id = res.id;
            this.props.addBankData(values);//Update log list without get from db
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
    const sc = (st.company_list.length > 1);//Singl Company
    return (
      <div>
        <Form layout="vertical" className="form-style-1" ref={this.formRef} onFinish={this.submitForm}>
          <AntInput name="id" containerClassName="dis-none-imp"  noRequired={true} />
          <Row gutter={10}>
            {sc &&
              <Col lg={prr ? 8 : 4} md={8} sm={24} xs={24}>
                <Spin tip="loading" size="small" spinning={st.loader}>
                  <AntInput filter={true} type="select" label="Company" name="company_ref_id"  options={st.company_list} disabled={st.disableCompanyFieldFixed} />
                </Spin>
              </Col>
            }
            <Col lg={prr ? (sc ? 8 : 12) : 4} md={(sc ? 8 : 12)} sm={12} xs={24}>
              <AntInput name="ac_name" label="Bank Name"  placeholder="e.g. Meezan Bank" />
            </Col>
            <Col lg={prr ? (sc ? 8 : 12) : 4} md={(sc ? 8 : 12)} sm={12} xs={24}>
              <AntInput name="ac_abbr" label="Abbreviation"  placeholder="e.g. Zee/Mee" />
            </Col>
            <Col lg={prr ? 24 : (sc ? 8 : 12)} md={prr ? 24 : 16} sm={prr ? 24 : 16} xs={24}>
              <AntInput name="description" label="Description"  placeholder="Type description (Optional)" noRequired="true" />
            </Col>
            <Col lg={prr ? 24 : 4} md={prr ? 24 : 8} sm={prr ? 24 : 8} xs={24}>
              {prr && <hr />}
              <Button className="btn_label_space btn_side_by_side w-full" htmlType="submit" type="primary" loading={this.state.loader}>
                {this.state.data ? 'Update' : 'Add'} Bank
              </Button>
            </Col>
          </Row>
        </Form>
      </div>
    );//End return
  }//End render

  componentDidMount() {
    this.getCompanyData(() => {
      var row = this.props.updateData;
      if (row) {
        //console.log(row)
        var updateData = {
          id: row.id,
          company_ref_id: row.company_ref_id,
          ac_name: row.ac_name,
          ac_abbr: row.ac_abbr,
          description: row.description
        }
        this.setState({ data: updateData }, () => { this.formRef.current.setFieldsValue(this.state.data); });
      }//End if condition
    });
  }//End componentDidMount

  // componentDidUpdate(prevProps) {
  //   if (prevProps.updatedCompanyList !== this.props.updatedCompanyList) {
  //     let newCompany = this.props.updatedCompanyList;
  //     newCompany = { value: newCompany.id, label: newCompany.company_abbr };
  //     this.setState({
  //       company_list: ListService.resetList(newCompany, this.state.company_list)
  //     });
  //   }//end if condition
  // }//End componentDidUpdate


}//End class

export default BankForm;