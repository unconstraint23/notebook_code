export default function throttle(fn, interval, options= { leading: true, trailing: false }) {
    const { leading, trailing } = options
    let lastTime = 0
    let timer = null
    // 基本实现
    // const _throttle = function(...args) {
    //     let nowTime = Date.now()
    //     let remainTime = interval - (nowTime - lastTime)
    //     if(remainTime <= 0) {
    //         fn.apply(this, args)
    //         lastTime = nowTime
    //     }
    // }
    // 加了trailing与leading
    // const _throttle = function(...args) {
    //     let nowTime = Date.now()
    //     if(!lastTime && !leading) {
    //         lastTime = nowTime
    //     }
    //     let remainTime = interval - (nowTime - lastTime)
    //     if(remainTime <= 0) {
    //         if(timer) {
    //             clearTimeout(timer)
    //             timer = null
    //         }
    //         fn.apply(this, args)
    //         lastTime = nowTime
    //     }
    //     if(!timer && trailing) {
    //         timer = setTimeout(() => {
    //             timer = null 
    //             clearTimeout(timer)
    //             fn.apply(this,args)
    //             lastTime = !leading ? 0 : Date.now()
    //         }, remainTime);
    //     }
    // }
    // 有返回值
    const _throttle = function(...args) {
        return new Promise((resolve, reject) => {
            let nowTime = Date.now()
        if(!lastTime && !leading) {
            lastTime = nowTime
        }
        let remainTime = interval - (nowTime - lastTime)
        if(remainTime <= 0) {
            if(timer) {
                clearTimeout(timer)
                timer = null
            }
           const res = fn.apply(this, args)
           resolve(res)
            lastTime = nowTime
        }
        if(!timer && trailing) {
            timer = setTimeout(() => {
                timer = null 
                clearTimeout(timer)
               const res = fn.apply(this,args)
               resolve(res)
                lastTime = !leading ? 0 : Date.now()
            }, remainTime);
        }
        })
        
    }
    return _throttle
}