import React, { Component } from 'react'
import { Descriptions } from 'antd';
import { HTTP } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';

class ViewDetails extends Component {
  state = {
    layout: 'vertical',
    descResponsiveDetails: { xxl: 4, xl: 4, lg: 4, md: 4, sm: 4, xs: 1 },
    descResponsiveDetailsTwoCol: { xxl: 2, xl: 2, lg: 2, md: 2, sm: 2, xs: 1 },
    descResponsiveDetailsThreeCol: { xxl: 3, xl: 3, lg: 3, md: 3, sm: 3, xs: 1 },
    descResponsiveDetailsFourCol: { xxl: 4, xl: 4, lg: 4, md: 4, sm: 4, xs: 2 },
    loader: false,
    data: {},
  }//End state

  getData = (id) => {
    this.setState({ loader: true });
    HTTP('get', '/itinerary/get/getDetails/' + this.props.id).then(res => {
      console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End function

  render() {
    const st = this.state;
    const data = this.state.data;
    return (
      <ScreenLoader active={st.loader}>

        <div className="circle-round-btn-container-view-modal">
          <div className="circle-round-btn">
            <button type="button" title="View Vertical" className={st.layout === 'vertical' ? 'btnToLink btnRound activeBtnRound' : 'btnToLink btnRound'} onClick={() => this.setState({ layout: 'vertical' })}><i className="las la-th-large" /></button>&nbsp;
            <button type="button" title="View Horizontal" className={st.layout === 'horizontal' ? 'btnToLink btnRound activeBtnRound' : 'btnToLink btnRound'} onClick={() => this.setState({ layout: 'horizontal' })}><i className="las la-th-list" /></button>
          </div>
        </div>

        <div id="scroll-style-1">
          <div className="description-custom">

            <h1>{data.it_number}</h1>
            <Descriptions size="small" layout={this.state.layout} bordered column={st.descResponsiveDetailsThreeCol} className={`three-col-${this.state.layout}-last-2-m`}>
              <Descriptions.Item label="Itinerary Name">{data.it_name}</Descriptions.Item>
              <Descriptions.Item label="Description">{data.it_desc}</Descriptions.Item>
            </Descriptions>
            <Descriptions size="small" layout={this.state.layout} bordered column={st.descResponsiveDetailsThreeCol} className={`three-col-${this.state.layout}  ${st.layout}`}>
              <Descriptions.Item label="Country">{data.country}</Descriptions.Item>
              <Descriptions.Item label="Region">{data.region}</Descriptions.Item>
              <Descriptions.Item label="Total Days">{data.day_range}</Descriptions.Item>
              {data.days_data && data.days_data.map((item, i) => {
                return (
                  <React.Fragment key={i}>
                    <Descriptions.Item label="Days" className={i !== 0 && 'no-label-vertical'}>{i + 1}</Descriptions.Item>
                    <Descriptions.Item label="City" className={i !== 0 && 'no-label-vertical'}>{item.city}</Descriptions.Item>
                    <Descriptions.Item label="Attraction" className={i !== 0 && 'no-label-vertical'}>{item[item.attraction]}</Descriptions.Item>
                  </React.Fragment>
                )
              })}
            </Descriptions>

            <h1>Inserted Details</h1>
            <Descriptions size="small" layout={this.state.layout} bordered column={st.descResponsiveDetailsTwoCol} className={`two-col-${this.state.layout}`}>
              <Descriptions.Item label="Inserted Date">{data.inserted_date}, {data.inserted_time}</Descriptions.Item>
              <Descriptions.Item label="Inserted By">{data.inserted_by_first_name} {data.inserted_by_last_name}</Descriptions.Item>
              {data.updated_date &&
                <React.Fragment>
                  <Descriptions.Item label="Updated Date">{data.updated_date}, {data.updated_time}</Descriptions.Item>
                  <Descriptions.Item label="Updated By">{data.updated_by_first_name} {data.updated_by_last_name}</Descriptions.Item>
                </React.Fragment>
              }
            </Descriptions>

          </div>
        </div>


      </ScreenLoader>
    )//End return
  }//End render
  componentDidMount() { this.getData(this.props.id); }//End componentDidMount
  componentDidUpdate(prevProps) { if (prevProps.id !== this.props.id) { this.getData(this.props.id); } }//End componentDidUpdate
}//End class
export default ViewDetails;