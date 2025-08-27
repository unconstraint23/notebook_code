function getSum(a,b,c) {
    return a+b+c;
  }
const curried = curry(getSum)
function curry(func) { 
    console.log(func,func.length, "---func");
    return function curriedFn(...args) { 
        //  console.log(args,args.length);
         console.log(...arguments, "---arguments");
         if(args.length<func.length){
             return function () { 
            return curriedFn(...args.concat(Array.from(arguments)))
         }
         }
        return func(...args)

     }
 } 
// console.log(curried(1,2,3));
console.log(curried(1)(2)(3));