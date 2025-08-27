function debouce(fn, delay) {
    let timer = null
    const _debouce = function(...args) {
        if(timer) clearTimeout(timer)
       timer = setTimeout(() => {
                fn.apply(this,args) //绑定对应函数的this
        },delay)
    }
    return _debouce
}