// 原型链继承：子类原型指向父类
// function Person(name) {
//     this.name = name
// }

// Person.prototype.run = function() {
//     console.log("runing")
// }

// function Student(sno) {
//     this.sno = sno
// }

// Student.prototype = new Person()

// 借用构造函数继承
// function Person(name, age, friends) {
//   this.name = name;
//   this.age = age;
//   this.friends = friends;
// }

// function Student(name, age, friends, sno) {
//   Person.call(this, name, age, friends);
//   this.sno = sno;
// }

// Student.prototype = new Person();

// Student.prototype.studying = function () {
//   console.log(this.sno + this.name);
// };

// 原型式继承函数： 等价于Object.create()
// var obj = {
//   name: "zrj",
//   age: 12,
// };
// function ObjFunc() {
//   this.name = "zrj";
//   this.age = 12;
// }

// function createObj(obj) {
//     function Fn() {}
//     Fn.prototype = obj
//     let o = new Fn()
//     return o
// }

// 寄生式继承 寄生式继承的思路是结合原型类继承和工厂模式的一种方式；即创建一个封装继承过程的函数, 该函数在内部以某种方式来增强对象，最后再将这个对象返回
var obj = {
  name: "zrj",
  age: 12,
};
function ObjFunc() {
  this.name = "zrj";
  this.age = 12;
}
function createObj(obj) {
  function Fn() {}
  Fn.prototype = obj;
  let o = new Fn();
  return o;
}

function PaCreateObj(name) {
  let newObj = createObj(obj);
  newObj.name = name;
  newObj.testFunction = function () {
    console.log("testfunc");
  };
  return newObj;   
}

let stu = new PaCreateObj("kobe")

// 寄生组合式继承：
// 1、子类原型指向父类的原型，同时给子类添加constructor属性指向自己
// 2、子类内部将父类指向子类

function inheritProtoType(subType, superType) {
    subType.prototype = Object.create(superType.prototype)
    Object.defineProperties(subType.prototype, "constructor", {
        enumberable: false,
        configurable: true,
        writable: true,
        value: subType
    })
}
function Person(name, age, friends) {
    this.name = name
    this.age = age
    this.friends = friends
}
Person.prototype.run = function() {
    console.log("runing")
}
function Student(name, age, friends, sno) {
    Person.call(this,name, age, friends)
    this.sno = sno
}
inheritProtoType(Student, Person)

// new内部的过程
function MyNew() {
    let p = {}
    p.__proto__ = MyNew.prototype
    MyNew.call(p)
    return p
}
