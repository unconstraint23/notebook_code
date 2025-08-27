function Person() {
    this.name = "haha"

}

Person.prototype.eating = function() {
    console.log("eating")
}

function Student() {
    this.sno = 12
}

let p = new Person()

Student.prototype = p

Student.prototype.studying = function() {
    console.log(this.sno + this.name)
}

let stu1 = new Student()
let stu2 = new Student()
console.log(stu1,stu2)
