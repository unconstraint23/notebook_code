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
      const defaultOnRejected = err => { throw err }
    fallCb = fallCb || defaultOnRejected

    const defaultOnFulfilled = value => { return value }
    successCb = successCb || defaultOnFulfilled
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
    catch(fallCb) {
     return this.then(undefined, fallCb)
    }
    finally(cb) {
      if(this.status === FULFILLED) {
        this.then(() => {
        cb()
        },undefined)
      } else if(this.status === REJECTED) {
        this.then(undefined, () => {
          cb()
          })
      }
      
    }
}
const promise = new MyPromise((resolve, reject) => {
    
    // resolve(1111)
    reject(2222)
  })
  
// 调用then方法多次调用
// promise.finally(() => {
//   console.log("finally")
// })


const p = new Promise((resolve,reject) => {
  return resolve(23232)
})
p.then(res => {
  console.log("then" + res)
})
p.finally((data) => {
  console.log("finally" + data)
})