//this cases

// console.log(this); // window
// "use strict"

// function test (){ // with use strict the result is window
//     console.log(this);

// }
// test()

// function test (){ // without use strict the result is undefined
//     console.log(this);

// }
// test()

// document.body.addEventListener('click' , function(){ //the result is <body></body>
//     console.log(this);

// })

// document.body.addEventListener("click" , function(){ // this == body
//     this.style.backgroundColor = "blue"
// })

// let person = { //this in this case == person{}
//     name:"yousef",
//     age:22,
//     jobTitle:"Frontend",
//     test:function(){
//         console.log(this.age);

//     }
// }
// person.test()

// let person = { //if this in double func the result will be window without use strict , with use strict the result is undefined
//     name:"yousef",
//     age:22,
//     test:function(){
//         console.log(this);
//         function test2(){
//             console.log(this);

//         }
//         test2()

//     }
// }
// person.test()

// function defaultBinding(){
//     console.log(this);

// }

// defaultBinding()

// function sayHi() {
//   console.log(this[1]);
// }

// const p = [ name = "Yousef" , age = 32 ];
// sayHi.call(p);




// function sayHi() {
//   console.log(this);
// }

// const p =  [ "Yousef"  , "ahmed"];
// sayHi.apply(p);

// //------------------------------//
// const fn = sayHi.bind(p);
// fn(); // this = p






//---------------------------------//
//hands on

// function test(){
//     console.log(this.fName);
//     console.log(this.lName);
    
// }

// let person = {
//     fName:"yousef",
//     lName:"elsayed"
// }
// test.call(person)


// function test2(){
//     console.log(this[0]);
//     console.log(this[1]);
    
// }

// let x = ["youse" , "elsayed"]
// test2.apply(x)


// small constructor pattern

// function User(fName , lname , age){
//     this.fName = fName
//     this.lname = lname
//     this.age = age
    
// }

// let yousef = new User("yousef" , "elsayed" , 22)
// let ahmed = new User("ahmed" , "elsayed" , 29)
// let salma = new User("salma" , "elsayed" , 25)

// console.log(ahmed , salma  , yousef);

// User.prototype.sayHi = function () {
//   console.log("Hi " + this.fName);
// };

// yousef.sayHi();
