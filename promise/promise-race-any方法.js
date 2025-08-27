const PENDING = "pending"; // 等待
const FULFILLED = "fulfilled"; // 成功
const REJECTED = "rejected"; // 失败
function executeCatchError(executeFn, value, resolve, reject) {
  try {
    const result = executeFn(value);
    resolve(result);
  } catch (error) {
    reject(error);
  }
}
class MyPromise {
  constructor(executor) {
    try {
      executor(this.resolve, this.reject);
    } catch (error) {}
  }
  successCb = undefined;
  fallCb = undefined;
  status = PENDING;
  value = undefined;
  reason = undefined;
  successCbList = [];
  fallCbList = [];
  resolve = (value) => {
    if (this.status === PENDING) {
      queueMicrotask(() => {
        if (this.status !== PENDING) return;
        this.status = FULFILLED;
        this.value = value;
        console.log("resolve 被调用",value);
        this.successCbList.forEach((fn) => {
          fn && fn(this.value);
        });
      });
    }
  };
  reject = (reason) => {
    if (this.status === PENDING) {
      queueMicrotask(() => {
        if (this.status !== PENDING) return;
        this.status = REJECTED;
        this.reason = reason;
        this.fallCbList.forEach((fn) => {
          fn && fn(this.reason);
        });
        console.log("reject 被调用");
      });
    }
  };
  then(successCb, fallCb) {
    const defaultOnRejected = (err) => {
      throw err;
    };
    fallCb = fallCb || defaultOnRejected;

    const defaultOnFulfilled = (value) => {
      return value;
    };
    successCb = successCb || defaultOnFulfilled;
    return new MyPromise((resolve, reject) => {
      if (this.status === PENDING) {
        this.successCbList.push(() => {
          executeCatchError(successCb, this.value, resolve, reject);
        });
        this.fallCbList.push(() => {
          executeCatchError(fallCb, this.reason, resolve, reject);
        });
      } else if (this.status === FULFILLED && successCb) {
        executeCatchError(successCb, this.value, resolve, reject);
      } else if (this.status === REJECTED) {
        executeCatchError(fallCb, this.reason, resolve, reject);
      }
    });
  }
  catch(fallCb) {
    return this.then(undefined, fallCb);
  }
  finally(cb) {
    if (this.status === FULFILLED) {
      this.then(() => {
        cb();
      }, undefined);
    } else if (this.status === REJECTED) {
      this.then(undefined, () => {
        cb();
      });
    }
  }
  static resolve(value) {
    return new MyPromise((resolve) => resolve(value));
  }
  static reject(reason) {
    return new MyPromise((resolve, reject) => reject(reason));
  }
  static all(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new Error("The args must be array type"));
      }
      const resultList = [];
      promises.forEach((promise) => {
        MyPromise.resolve(promise).then(
          (res) => {
            resultList.push(res);
            if (resultList.length === promises.length) {
              resolve(resultList);
            }
          },
          (err) => {
            reject(err);
          }
        );
      });
    });
  }
  static allSettled(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new Error("The args must be array type"));
      }
      const resultList = [];
      promises.forEach((promise) => {
        MyPromise.resolve(promise).then(
          (res) => {
            resultList.push({status: FULFILLED, value: res})
            if(resultList.length === promises.length) {
              resolve(resultList)
            }
          },
          (err) => {
            resultList.push({status: REJECTED, value: res})
            if(resultList.length === promises.length) {
              resolve(resultList)
            }
          }
        );
      });
    });
  }
  static race(promises) {
    return new MyPromise((resolve, reject) => {
      promises.forEach(promise => {
        promise.then(resolve,reject)
      })
    })
  }
  static any(promises) {
    const reasons = []
    return new MyPromise((resolve, reject) => {
        promises.forEach(promise => {
          promise.then(resolve, err => {
            reasons.push(err)
            if(reasons.length === promises.length) {
              reject(new AggregateError(reasons))
            }
          })
        })
    })
  }
}
const p1 = new Promise((resolve) => {
  setTimeout(() => { resolve(1111) }, 1000)
})
const p2 = new Promise((resolve, reject) => {
  setTimeout(() => { reject(2222) }, 2000)
})
const p3 = new Promise((resolve) => {
  setTimeout(() => { resolve(3333) }, 3000)
})
// MyPromise.all([p1, p2, p3]).then(res => {
//   console.log(res)
// }).catch(err => {
//   console.log(err)
// })

MyPromise.allSettled([p1, p2, p3]).then(res => {
  console.log(res)
})
