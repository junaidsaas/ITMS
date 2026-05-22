import React, { Component } from 'react'
import { Row, Col, Divider } from 'antd';
import { withRouter } from 'react-router-dom'
import { DownCircleOutlined, UpCircleOutlined, LoadingOutlined } from '@ant-design/icons';

class WebViewFormSection extends Component {
  render() {
    const dtc = this.props.data;
    const loader = this.props.loader;
    return (
      <div className="form-section">
        <Divider className="heading">FORMS</Divider>
        <Row gutter={window.rowGutterSmall}>
          <Col lg={8} xs={8}>
            <button className="btnToLink form-btn" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/e/purchaseOrderForm')}>
              <DownCircleOutlined /><br />
              Purchase Order
            </button>
          </Col>
          <Col lg={8} xs={8}>
            <button className="btnToLink form-btn" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/e/saleOrderForm')}>
              <UpCircleOutlined /><br />
              Sale Order
            </button>
          </Col>
          <Col lg={8} xs={8}>
            <button className="btnToLink form-btn" onClick={() => this.props.history.push(process.env.PUBLIC_URL + '/e/inventoryAdjustment')}>
              <i className="las la-cubes" /><br />
              Adjustment
            </button>
          </Col>
        </Row>

        <div className="detail-box m-t-12">
          <table width="100%">
            <tbody>
              <tr>
                <td width="25%" align="center" valign="top">
                  <i className="las la-arrow-circle-down" />
                </td>
                <td width="75%">
                  <b>Purchase Order</b>
                  <p>Count of pending and remaining partial entries for purchase order.</p>
                </td>
              </tr>
            </tbody>
          </table>
          <hr />
          <div className="count">
            {loader ? <span className="custom-loader"><LoadingOutlined /> <span className="tip">Loading, Please wait...</span></span> :
              <React.Fragment>
                <div>
                  <p>Total Pending</p><b>{dtc.poPendingCount}</b>
                </div>
                <div>
                  <p>Total Partial</p><b>{dtc.poPartialCount}</b>
                </div>
              </React.Fragment>
            }
          </div>
        </div>

        <div className="detail-box m-t-12">
          <table width="100%">
            <tbody>
              <tr>
                <td width="25%" align="center" valign="top"><i className="las la-arrow-circle-up" /></td>
                <td width="75%">
                  <b>Sale Order</b>
                  <p>Count of pending and remaining partial entries for sale order.</p>
                </td>
              </tr>
            </tbody>
          </table>
          <hr />
          <div className="count">
            {loader ? <span className="custom-loader"><LoadingOutlined /> <span className="tip">Loading, Please wait...</span></span> :
              <React.Fragment>
                <div>
                  <p>Total Pending</p><b>{dtc.soPendingCount}</b>
                </div>
                <div>
                  <p>Total Partial</p><b>{dtc.soPartialCount}</b>
                </div>
              </React.Fragment>
            }
          </div>
        </div>
      </div>
    )//End return
  }//End render
}//Enc class
export default withRouter(WebViewFormSection);