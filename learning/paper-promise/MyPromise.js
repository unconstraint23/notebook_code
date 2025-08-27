
const PENDING = 'pending'; // 等待
const FULFILLED = 'fulfilled'; // 成功
const REJECTED = 'rejected'; // 失败
class MyPromise {
    // 实例化的时候会立即执行
    constructor(executor) {
        // 利用try catch来处理构造器可能发生的错误
        try {
            executor(this.resolve, this.reject)
        } catch (e) {
            this.reject(e);
        }
    }
    status = PENDING
    // 执行成功后返回的值
    value = undefined
    // 执行失败后返回的值
    reason = undefined
    // 成功回调
    successCallback = [];
    // 失败回调
    failCallback = [];
    resolve = (value) => {
        // 如果状态不是等待状态，则不能往下执行
        if (this.status !== PENDING) return
        this.status = FULFILLED
        this.value = value
        while (this.successCallback.length) {
            this.successCallback.shift()()
        }
    }
    reject = (error) => {
        if (this.status !== PENDING) return
        this.status = REJECTED
        this.reason = error
        while (this.failCallback.length) {
            this.failCallback.shift()(error)
        }
    }
    then(successcallback, failcallback) {

        successcallback = successcallback ? successcallback : value => value;
        failcallback = failcallback ? failcallback : error => { throw error }
        let promise2 = new MyPromise((resolve, reject) => {
            if (this.status === FULFILLED) {
                // 这里用异步是因为要将promise2传到另一个函数中,所以要等promise2实例化完毕
                setTimeout(() => {
                    try {
                        let res1 = successcallback(this.value);
                        resolvePromise(promise2, res1, resolve, reject)
                    } catch (e) {
                        // 将捕获到的错误传给下一个promise的reject方法
                        reject(e)
                    }

                }, 0);
            }
            else if (this.status === REJECTED) {
                setTimeout(() => {
                    try {
                        let err1 = failcallback(this.reason)
                        resolvePromise(promise2, err1, resolve, reject)
                    } catch (e) {
                        reject(e)
                    }

                }, 0);

            }
            // 状态为pendding时
            else {
                // 这里也要对回调函数的执行结果进行处理
                this.successCallback.push(() => {
                    try {
                        let res = successcallback(this.value)
                        resolvePromise(promise2, res, resolve, reject)
                    } catch (e) {
                        reject(e)
                    }

                })
                this.failCallback.push(() => {
                    try {
                        let err = failcallback(this.reason)
                        resolvePromise(promise2, err, resolve, reject)
                    } catch (e) {
                        reject(e)
                    }
                }
                )
            }
        })
        return promise2;
    }
    static all(array) {
       
        // 结果返回数组
        let result = []
        let count = array.length;
        return new MyPromise((resolve,reject) => {
            if(!Array.isArray(array)) {
                return reject(new Error("The args must be array type"))
            }
            function normalData(key,value) {
                result[key] = value
                count--;
                if(count == 0) {
                    console.log("108"+" "+result);
                    resolve(result)
                }
            }
            // for循环中存在异步操作，要等待异步操作执行完拿到结果才能进行下一步的操作
            for (let i = 0; i < array.length; i++) {
                const current = array[i];
                if(current instanceof MyPromise) {
                    current.then(value => normalData(i,value),error => reject(error))
                }
                else {
                    // 普通值
                    normalData(i,array[i])
                }
            }
            
        })
        
    }
    static resolve(value) {
        if(value instanceof MyPromise)
            return value
        else {
            return new MyPromise(resolve => resolve(value))
        }
    }
    finally(callback) {
        return this.then((value) => {
           return MyPromise.resolve(callback()).then(value => value)
            
        },(error) => {
           return MyPromise.resolve(callback()).then(error => {throw error})
            
        })
    }
    catch(failCallback) {
        return this.then(undefined,failCallback)
    }
}

function resolvePromise(promise2, res, resolve, reject) {
    if (promise2 === res) {
        return reject(new TypeError('Chaining cycle detected for promise #<Promise>'))
    }
    if (res instanceof MyPromise) {
        // promise 对象
        res.then(value => resolve(value), reason => reject(reason));
        //   res.then(resolve, reject);
    } else {
        // 普通值
        resolve(res);
    }
}
module.exports = MyPromise;