function debouce(fn,delay,immediate = false,resultCallback) {
    let timer = null
    let isInvoke = false
   
    const _debouce = function(...args) {
        return new Promise((resolve,reject) => {
        if(timer) clearTimeout(timer)
        if(immediate && !isInvoke) {
            console.log(this)
           const res = fn.apply(this,args)
            if(resultCallback) resultCallback(res)
            resolve(res)
            isInvoke = true
            return
        }
       timer = setTimeout(() => {
        console.log(this)
               const res = fn.apply(this,args) //绑定对应函数的this
               if(resultCallback) resultCallback(res)
                isInvoke = false
                resolve(res)
        },delay)
    })
    }
    
    return _debouce
    
}