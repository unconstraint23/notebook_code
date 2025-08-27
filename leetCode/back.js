const goodsType= '鞋子';
const specList = [
    ['运动鞋', '休闲鞋'],
    ['36码', '45码'],
    ['红色', '蓝色'],
    ['高帮', '低帮'],
  ]
  function backTrace(specList) {
        const res = []
        const back = (list, index) => {
            if(Array.isArray(list)) {
                back(list[0],0)
            }
            if(index >= list.length) {
                return;
            }
            if(res.length === specList.length) {
                let str = res.join("-")
                console.log(str);
                return;
            }
            res.push(list[index])
            back(list,index + 1);
            console.log(res);
            res.pop();
            console.log(res);
        }
        back(specList[0], 0);
        
  }
  backTrace(specList)