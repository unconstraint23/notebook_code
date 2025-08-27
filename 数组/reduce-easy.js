Array.prototype.myreduce = function(cb, initialValue) {
    let arr = this
    let res = initialValue || arr[0]
    for (let i = initialValue ? 1 : 0; i < arr.length; i++) {
        res = cb(res, arr[i], i, arr)
        
    }
    return res
}