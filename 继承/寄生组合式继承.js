function createObj(o) {
    function Fn() {}
    Fn.prototype = o 
    let newObj = new Fn()
    return newObj
}
function inheritPrototype(SubType,superType) {
    SubType.prototype = Object.create(superType.prototype)
    // constructor 的值
    Object.defineProperty(SubType.prototype,"constructor",{
        enumerable: false,
        configurable: true,
        writable: true,
        value: SubType
    })
}
function Person(name,age) {
    this.name = name
    this.age = age

}
Person.prototype.running = function() {
    console.log("running~")
  }
  
  Person.prototype.eating = function() {
    console.log("eating~")
  }
function Student(name,age,sno,score) {
    Person.call(this,name,age)
    this.sno = sno
    this.score = score
}
inheritPrototype(Student,Person)
Student.prototype.studying = function() {
    console.log("studying~")
  }

  let stu = new Student("kobe",13,11,81)
  console.log(stu)
stu.studying()
stu.running()
stu.eating()

console.log(stu.constructor.name)
