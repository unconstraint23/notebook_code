export default function debounce(fn, delay, immediate = false) {
     let timer = null
     let record = false
    //  基本实现
    //  const _debouce = function(...args) {
    //     if(timer) {
    //         clearTimeout(timer)
    //     }
    //     timer = setTimeout(() => {
    //             fn.apply(this,args)
    //     },delay)
    //  }
    // 立即执行
    // const _debouce = function(...args) {
    //     if(immediate && !record) {
    //         fn.apply(this,args)
    //         record = true
    //         return
    //     }
    //         if(timer) {
    //         clearTimeout(timer)
    //     }
    //     timer = setTimeout(() => {
    //             fn.apply(this,args)
    //     },delay)
    // }
    // 函数返回值
    const _debouce = function(...args) {
        return new Promise((resolve, reject) => {
         if(immediate && !record) {
          const res = fn.apply(this,args)
            record = true
            resolve(res)
            return
        }
            if(timer) {
            clearTimeout(timer)
        }
        timer = setTimeout(() => {
              const res = fn.apply(this,args)
              resolve(res)
        },delay)
        })
        
    }
     return _debouce
}