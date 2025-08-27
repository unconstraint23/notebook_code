var obj = {
    running: function() {
        console.log("running")
      }
}
function createObj(o) {
    function Fn() {

    }
    Fn.prototype = o 
    let newObj = new Fn() //新对象的原型指向 o
    return newObj
}
function CreateObj(name) {
    let newObj = Object.create(obj)
    newObj.name = name
    newObj.testFunction = function() {
        console.log("testfunc")
    } 
    return newObj
}

let obj1 = new CreateObj("kobe")
let obj2 = new CreateObj("wade")
let obj3 = new CreateObj("paul")
obj1.running = function() {
    console.log("xixixix")
}
obj1.running()
obj2.running()
// console.log(obj1,obj2,obj3)