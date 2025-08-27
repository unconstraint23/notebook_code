const MyPromise = require('./myPromise')
let promise = new MyPromise((resolve,reject) => {
     resolve('success')
    // throw new Error('exe error')
    // reject("fail")
    // setTimeout(() => {
    //    resolve('success') 
    // },2000)
})
function p1() {
   return new MyPromise((resolve,reject) => {
    
    
    setTimeout(() => {
        resolve('p1 success') 
    },2000)
    })
}  
function p2() {
   return new MyPromise((resolve,reject) => {
        // resolve('p2 success')
        reject('fail')
    })
}  
function other() {
    return new MyPromise((resolve,reject) => {
        resolve('other')
    })
  }
  p2().then(value => {
      console.log(value);
  }).catch(err => {
      console.log(2323);
      console.log(err);
  })
 
//   p2().finally(() => {
//       console.log('finally');
//       return p1()
//   }).then(value => {
//     console.log(value);
//   },err => {
//     console.log(err);
//   })

//  MyPromise.all(['a',p1(),'c',p2(),'d']).then(value => {
//     console.log(value);
//  })
// MyPromise.resolve(10).then(value => {
//     console.log(value);
// })
// MyPromise.resolve(p1()).then(value => {
//     console.log(value);
// })
//   promise.then().then().then(value => {
//       console.log(value);
//   })
//   promise.then(value => {
//       console.log(value);
//       return 'aaa'
//     //   throw new Error('exe error')
//   },err => {
//       console.log(err);
//       return 2300
//   }).then(value => {
//       console.log(value);
//   },err => {
//       console.log("asdsdad",err);
//   })
// promise.then(value => {
//     console.log(value);
//    return other()
// }).then(value => {
//     console.log(value);
// })
// let p1 = promise.then(value => {
//     console.log(value);
//     return p1;
// })
// p1.then(value => {

// },err => {
//     console.log(err);
// })