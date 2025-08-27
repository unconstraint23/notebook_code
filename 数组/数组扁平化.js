// 实际上就是降维
function flat(arr, depth = 1) {
    if(depth > 0) {
        return arr.reduce((pre,cur) => {
            pre.concat(Array.isArray(cur) ? flat(cur,depth - 1) : cur)
        },[])
    } else {
        arr.slice()
    }
}