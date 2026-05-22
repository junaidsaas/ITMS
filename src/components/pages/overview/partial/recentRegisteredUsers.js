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
        id: 1,
        name: 'Kashif Fazal',
        board_name: '$5 Board Optional',
        join_date: '13rd Dec 2021'
      }, {
        id: 2,
        name: 'Zaid Bhai',
        board_name: '$15 Board Optional',
        join_date: '15th Dec 2021'
      }, {
        id: 3,
        name: 'Arif Alvi',
        board_name: '$2 Board Optional',
        join_date: '16rd Dec 2021'
      }, {
        id: 4,
        name: 'Abrar Bhai',
        board_name: '$42 Board Optional',
        join_date: '18rd Dec 2021'
      }],
    }//End state
  }//End constructor
  render() {
    return (
      <div className="box m-t-15">
        <h3 className="current_label_sub_heading">RECENT REGISTERED USERS</h3>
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
                      <span className="fs-11">{item.join_date}</span>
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
    // HTTP('get', '/adminDashboard/get/recentRegisteredUsers').then(res => {
    //   // console.log(res);
    //   this.setState({ loader: false });
    //   if (!res) { return false; }
    //   this.setState({ data: res.data });
    // });
  }//End componentDidMount
}//End class
export default RecentGiftSenderUsers;