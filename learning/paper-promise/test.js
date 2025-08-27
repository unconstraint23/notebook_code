const MyPromise = require('./myPromise')
function p1() {
    return new MyPromise((resolve, reject) => {
        setTimeout(() => {
            // resolve('success')
            reject("fail p1")
        }, 2000);
    })
}
function p2() {
    return new MyPromise( (resolve, reject) => {
        resolve('p2 success')
        // reject("p2 fail")
    })
}
p2().catch(err => {
    console.log(err);
}).then(res => {
    console.log(res);
}).test(res=> {
    console.log(res);
})
// p2().finally(()=> {
//     console.log("回调");
//     return p1()
// }).then(res => {
//     console.log(res);
// },err => {
//     console.log(err);
// })
// MyPromise.resolve(1000).then(res => {
//     console.log(res);
// })
// MyPromise.resolve(p1()).then(res => {
//     console.log(res);
// })
// MyPromise.all([1, 2, p1(), p2(), 44]).then(res => {
//     console.log(res);
// }, err => {
//     console.log("22" + err);
// })
// let promise1 = new MyPromise((resolve,reject) => {
//     resolve('success')
//     // reject("fail")

// });
// promise1.then(
// ).then().then(data => {
//     console.log(25);
//     console.log(data);
// },err=> {
//     console.log(err);
// })
// let res = promise1.then((data)=>{
//     console.log(data);
//     throw new Error("异常错误")
// }).then(value => {
//     console.log(value);
// },err => {
//     console.log(err);
// })
