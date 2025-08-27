var obj = {
    name: "zrj",
    age: 12
}
function ObjFunc() {
    this.name = "zrj"
    this.age = 12
}
function createObj(o) {
    function Fn() {

    }
    Fn.prototype = o 
    let newObj = new Fn() //新对象的原型指向 o
    return newObj
}

// var info = createObj(obj)
let info = Object.create(ObjFunc) //这里做的事情和上边一样

console.log(info.__proto__)