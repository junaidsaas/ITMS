const ListServices = {
  resetRow: (data, listData) => {
    listData = [...listData];
    var dataIndex = listData.findIndex(x => x.id === data.id);
    listData[dataIndex] = { ...listData[dataIndex], ...data };
    return listData;
  },//End function

  resetList: (data, listData) => {
    listData = [...listData];
    data.key = (listData.length + 1);//Total key of list +1
    listData.unshift(data);
    return listData;
  },//End function

  deleteRow: (data, listData) => {
    listData = [...listData];
    var dataIndex = listData.findIndex(x => x.id === data.id);
    delete listData[dataIndex];
    listData = listData.filter(item => item);
    listData.reverse();
    listData.forEach((item, i) => { listData[i].key = (i + 1); })
    listData.reverse();
    return listData;
  }//End function

}//End Services

export default ListServices;
