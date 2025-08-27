const PENDING = 'pending'
const FULFIFILLED = 'fulfilled'
const REJECTED = 'rejected'
class MyPromise {
    constructor(exe) {
        try {
           exe(this.resolve,this.reject)  
        } catch (error) {
            this.reject(error)
        }
        
    }
    status = PENDING
    value = undefined
    reason = undefined
    successCallback = []
    failCallback = []
    
    resolve = (value) => {
        if(this.status !== PENDING)
            return
        this.status = FULFIFILLED
        this.value = value
        while (this.successCallback.length) {
            this.successCallback.shift()()
        }
    }
    reject = (reason) => {
        if(this.status !== PENDING)
            return
        this.status = REJECTED
        this.reason = reason
        while (this.failCallback.length) {
            this.failCallback.shift()()
        }
    }
    then (successCallback,failCallback) {
       successCallback = successCallback?successCallback:value => value
       failCallback = failCallback?failCallback:err =>{throw err}
        let promise2 = new MyPromise((resolve,reject) => {
            if(this.status == FULFIFILLED) {
                setTimeout(() => {
                    try {
                      let x = successCallback(this.value)
                    // 判断x是不是普通值，还是一个promise,或者说返回的是它自己
                    // promise对象：去查看promise对象返回的值，根据这个值去调用resolve或reject
                    resolvePromise(promise2,x,resolve,reject)  
                    } catch (error) {
                        reject(error)
                    }
                    
                },0)
                
            }
            else if(this.status == REJECTED) {
                
                setTimeout(() => {
                    try {
                      let x = failCallback(this.reason)
                    // 判断x是不是普通值，还是一个promise,或者说返回的是它自己
                    // promise对象：去查看promise对象返回的值，根据这个值去调用resolve或reject
                    resolvePromise(promise2,x,resolve,reject)  
                    } catch (error) {
                        reject(error)
                    }
                    
                },0)
            }
            else {
                this.successCallback.push(() => {
                    setTimeout(() => {
                        try {
                          let x = successCallback(this.value)
                        // 判断x是不是普通值，还是一个promise,或者说返回的是它自己
                        // promise对象：去查看promise对象返回的值，根据这个值去调用resolve或reject
                        resolvePromise(promise2,x,resolve,reject)  
                        } catch (error) {
                            reject(error)
                        }
                        
                    },0)
                }) 
                this.failCallback.push(() => {
                    setTimeout(() => {
                        try {
                          let x = failCallback(this.reason)
                        // 判断x是不是普通值，还是一个promise,或者说返回的是它自己
                        // promise对象：去查看promise对象返回的值，根据这个值去调用resolve或reject
                        resolvePromise(promise2,x,resolve,reject)  
                        } catch (error) {
                            reject(error)
                        }
                        
                    },0)
                }) 

            }
        })
       return promise2 
    }
    catch(failback) {
        return this.then(undefined,failback)
    }
    finally(callback) {
       return this.then(value => {
            return MyPromise.resolve(callback()).then(() => value)
        },err => {
            return MyPromise.resolve(callback()).then(() => {throw err})
        })
    }
    static all(array) {
        console.log(this);
        let result = []
        let index = 0
        return new Promise((resolve,reject) => {
            function addData(key,value) {
            result[key] = value
            index++
            if(index == array.length) {
                resolve(result)
            }
        }
        for (let i = 0; i < array.length; i++) {
            let current = array[i]
            if(current instanceof MyPromise) {
                current.then(value => addData(i,value),err => reject())
            }
            else {
                addData(i,array[i])
            }
            
        }
        })
        
    }
    static resolve(value) {
        if(value instanceof MyPromise) {
            return value
        }
        else {
            // 普通值
            return new MyPromise(resolve => {
                resolve(value)
            })
        }
    }
}
function resolvePromise(promise,value,resolve,reject) { 
    if(promise === value) {
        return reject(new TypeError('chaining cycle detected for promise #<Promise>'))
    }
    if(value instanceof MyPromise) {
        value.then(value => resolve(value),err => reject(err))
    }
    else {
        resolve(value)
    }
 }
 module.exports = MyPromise