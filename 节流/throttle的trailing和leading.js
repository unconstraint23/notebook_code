function throttle(fn, interval, options= { leading: true, trailing: false }) {
    // leading表示在开始第一次的时候是否马上触发，trailing表示是否触发在间隔周期内的操作
    const { leading, trailing } = options
    let timer = null
    let lastTime = 0
    const _throttle = function(...args) {
        return new Promise((resolve,reject) => {
            let nowTime = Date.now()
        if(!leading && !lastTime) {
            lastTime = nowTime
        }
        let remainTime = interval - (nowTime - lastTime)
        if(remainTime <= 0) {
            if(timer) {
                clearTimeout(timer)
                timer = null
            }
           const res = fn.apply(this,args)
           resolve(res)
            lastTime = nowTime
            return 
        }
        if(!timer && trailing) {
            timer = setTimeout(() => {
              const res = fn.apply(this,args)
                resolve(res)
                lastTime = !leading ? 0 : Date.now()
                timer = null
            }, remainTime);
        }
        })
        
    }
    return _throttle
}