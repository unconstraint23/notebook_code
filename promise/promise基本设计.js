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
    resolve = (value) => {
        if(this.status === PENDING) {
            this.status = FULFILLED
            this.successCb = value
            console.log("resolve 被调用")
        }
        
    }
    reject = (reason) => {
        if(this.status === PENDING) {
            this.status = REJECTED
            this.fallCb = reason
            console.log("reject 被调用")
        }
    }
    then() {

    }
}
const promise = new MyPromise((resolve, reject) => {
    
    // resolve(1111)
    reject(2222)
  })
  
//   promise.then(res => {
  
//   }, err => {
  
//   })
