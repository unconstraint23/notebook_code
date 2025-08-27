const PENDING = 'pending'; // 等待
const FULFILLED = 'fulfilled'; // 成功
const REJECTED = 'rejected'; // 失败
function executeCatchError(executeFn, value, resolve, reject) {
  try {
     const result = executeFn(value)
     resolve(result)
  } catch (error) {
      reject(error)
  }
}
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
          queueMicrotask(() => {
            if(this.status !== PENDING) return
              this.status = FULFILLED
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
          queueMicrotask(() => {
            if(this.status !== PENDING) return
              this.status = REJECTED
                this.reason = reason
                this.fallCbList.forEach(fn => {
                    fn && fn(this.reason)
                })
            console.log("reject 被调用")
            })
            
        }
    }
    then(successCb,fallCb) {
      return new MyPromise((resolve,reject) => {
         if(this.status === PENDING) {
           this.successCbList.push(() => {
             executeCatchError(successCb,this.value,resolve,reject)
           })
           this.fallCbList.push(() => {
            executeCatchError(fallCb,this.reason,resolve,reject)
          })
        } else if(this.status === FULFILLED && successCb) {
          executeCatchError(successCb,this.value,resolve,reject)
        } else if(this.status === REJECTED) {
          executeCatchError(fallCb,this.reason,resolve,reject)
        }
      })
       
       
    }
}
const promise = new MyPromise((resolve, reject) => {
    
    // resolve(1111)
    reject(2222)
  })
  
 // 调用then方法多次调用
 promise.then(res => {
  console.log("res1:", res)
  return "aaaa"
  // throw new Error("err message")
}, err => {
  console.log("err1:", err)
  return "bbbbb"
  // throw new Error("err message")
}).then(res => {
  console.log("res2:", res)
}, err => {
  console.log("err2:", err)
})
  
