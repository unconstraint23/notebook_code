function debouce(fn, delay,immediate = false) {
    // 1：第一次输入的时候立即执行，但下一次就不能立即执行了
    // 2：在1的操作完一段时间后，我再次调用的时候就要触发立即执行操作
    let timer = null
    let isInvoke = false
    const _debouce = function(...args) {
        if(timer) clearTimeout(timer)
        if(immediate && !isInvoke) {
            fn.apply(this,args)
            isInvoke = true
            return
        }
       timer = setTimeout(() => {
                fn.apply(this,args) //绑定对应函数的this
                isInvoke = false
        },delay)
    }
    return _debouce
}