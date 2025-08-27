class Person {
    constructor(name) {
        this.name = name
    }
    say() {
        console.log(this,this.name);
    }
    static create(name) {
        console.log(this);
        return new Person(name)
    }
}
const p1 = Person.create('tom')
p1.say()
// const p1 = new Person()
// p1.create('bob')