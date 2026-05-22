import { SketchPicker } from 'react-color';
import { Slider, Sketch, Material, Colorful, Compact, Circle, Wheel, Block, Github, Chrome } from '@uiw/react-color';

import React, { Component } from 'react';
import { Button, ConfigProvider } from 'antd';
import 'antd/dist/antd.variable.min.css';

class Test extends Component {
  state = {
    selectedColor: ''
  }

  setColor = (color) => {
    ConfigProvider.config({
      theme: {
        primaryColor: color,
      },
    });
  }

  render() {
    return (
      <div>
        <Button type="primary">asdf</Button>

        asdf - asdf  ={this.state.selectedColor}=
        <Sketch
          style={{ marginLeft: 20 }}
          color={'#fff'}
          onChange={(color) => {
            // console.log(color);
            this.setState({ selectedColor: color.hex })
            this.setColor(color.hex);
          }}
        />

      </div>
    )//End return
  }//End render
}//End class
export default Test;