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
    resolve = (value) => {
        if(this.status === PENDING) {
            this.status = FULFILLED
            queueMicrotask(() => {
                this.value = value
                console.log("resolve 被调用")
                console.log(this.successCb)
               this.successCb && this.successCb(value)
            })
           
        }
        
    }
    reject = (reason) => {
        if(this.status === PENDING) {
            this.status = REJECTED
            queueMicrotask(() => {
                this.reason = reason
                this.fallCb && this.fallCb(reason)
            console.log("reject 被调用")
            })
            
        }
    }
    then(successCb,fallCb) {
       this.successCb = successCb
       this.fallCb = fallCb
    }
}
const promise = new MyPromise((resolve, reject) => {
    
    resolve(1111)
    // reject(2222)
  })
  
  promise.then(res => {
    console.log("res1:", res)
  }, err => {
  
  })
