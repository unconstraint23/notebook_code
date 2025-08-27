const person = {
    name :'bon',
    sayHi: function () {
        console.log(this);
      },
      asyncHi:() => {
          console.log(this);
      }
}
person.sayHi()
person.asyncHi()
