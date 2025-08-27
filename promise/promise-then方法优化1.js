const PENDING = 'pending'; // 等待
const FULFILLED = 'fulfilled'; // 成功
const REJECTED = 'rejected'; // 失败

class MyPromise {
    constructor(executor) {
        try {
           executor(this.resolve,this.reject) 
        } catch (error) {
            
        }
        
    }
    successCb = undefined
    fallCb = undefined
    status = PENDING
    value = undefined
    reason = undefined
    successCbList = []
    fallCbList = []
    resolve = (value) => {
        if(this.status === PENDING) {
            this.status = FULFILLED
            queueMicrotask(() => {
                this.value = value
                console.log("resolve 被调用")
                this.successCbList.forEach(fn => {
                    fn && fn(this.value)
                })
               
            })
           
        }
        
    }
    reject = (reason) => {
        if(this.status === PENDING) {
            this.status = REJECTED
            queueMicrotask(() => {
                this.reason = reason
                this.fallCbList.forEach(fn => {
                    fn && fn(this.reason)
                })
            console.log("reject 被调用")
            })
            
        }
    }
    then(successCb,fallCb) {
        if(this.status === PENDING) {
           this.successCbList.push(successCb)
           this.fallCbList.push(fallCb)
        } else if(this.status === FULFILLED) {
            successCb(this.value)
        } else if(this.status === REJECTED) {
            fallCb(this.reason)
        }
       
    }
}
const promise = new MyPromise((resolve, reject) => {
    
    resolve(1111)
    reject(2222)
  })
  
 // 调用then方法多次调用
promise.then(res => {
    console.log("res1:", res)
  }, err => {
    console.log("err:", err)
  })
  
  promise.then(res => {
    console.log("res2:", res)
  }, err => {
    console.log("err2:", err)
  })
  
  // const promise = new Promise((resolve, reject) => {
  //   resolve("aaaaa")
  // })
  
  // 在确定Promise状态之后, 再次调用then
  setTimeout(() => {
    promise.then(res => {
      console.log("res3:", res)
    }, err => {
      console.log("err3:", err)
    })
  }, 1000)
