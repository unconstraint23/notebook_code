function Person(name,age,friends) {
    this.name = name
    this.age = age
    
    this.friends = friends
}

Person.prototype.eating = function() {
    console.log("eating")
}

function Student(name,age,sno,friends) {
    Person.call(this,name,age,friends)
    this.sno = sno
}

let p = new Person()

Student.prototype = p

Student.prototype.studying = function() {
    console.log(this.sno + this.name)
}

let stu1 = new Student("zs",12,12,["ls",'ww'])
let stu2 = new Student("ls",15,14,["ll","wade"])
console.log(stu1,stu2)
