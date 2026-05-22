import React, { Component } from 'react';
import { Select, Space } from 'antd';
const options = [];

for (let i = 10; i < 36; i++) {
  const value = i.toString(36) + i;
  options.push({
    label: `Long Label: ${value}`,
    value,
  });
}

const Demo = () => {
  const [value, setValue] = React.useState(['a10', 'c12', 'h17', 'j19', 'k20']);
  const selectProps = {
    mode: 'multiple',
    style: {
      width: '50%',
    },
    value,
    options,
    onChange: (newValue) => {
      setValue(newValue);
    },
    
  };
  return (
    <Space
      direction="vertical"
      style={{
        width: '100%',
      }}
    >
      <Select {...selectProps} maxTagCount='responsive' placeholder= 'Select Item...'/>
    </Space>
  );
};

export default Demo;