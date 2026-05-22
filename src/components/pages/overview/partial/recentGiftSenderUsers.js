import React, { Component } from 'react'
import { List, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
// import { HTTP } from '../../../services';
import ScreenLoader from '../../../externalComponents/screen-loader';

class RecentGiftSenderUsers extends Component {
  constructor(props) {
    super(props);
  this.state = {
    loader: false,
    data: [{
      id : 1,
      name : 'Saleem Sattar',
      board_name:'$46 Board Optional',
      sent_date : '13rd Jan 2022'
    },{
      id : 2,
      name : 'Dowood Bhai',
      board_name:'$12 Board Optional',
      sent_date : '21st Jan 2021'
    },{
      id : 3,
      name : 'Daniyal Bhai',
      board_name:'$11 Board Optional',
      sent_date : '25th Jan 2021'
    },{
      id : 4,
      name : 'Rahim Katiyar',
      board_name:'$23 Board Optional',
      sent_date : '26th Jan 2021'
    }],
  }//End state
  }//End constructor
  render() {
    return (
      <div className="box m-t-15">
        <h3 className="current_label_sub_heading">Recent Gift Sender Users</h3>
        <hr className="hr-1" />
        <ScreenLoader active={this.state.loader}>
          <List
            itemLayout="horizontal"
            dataSource={this.state.data}
            renderItem={item => (
              <List.Item>
                <List.Item.Meta
                  avatar={<Avatar src={item.profileImage} icon={<UserOutlined />} />}
                  title={item.name}
                  description={
                    <div className="flex-sb-m">
                      <span>{item.board_name}</span>
                      <span className="fs-11">{item.sent_date}</span>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        </ScreenLoader>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    // this.setState({ loader: true });
    // HTTP('get', '/adminDashboard/get/gecentGiftSenderUsers').then(res => {
    //   // console.log(res);
    //   this.setState({ loader: false });
    //   if (!res) { return false; }
    //   this.setState({ data: res.data });
    // });
  }//End componentDidMount
}//End class
export default RecentGiftSenderUsers;