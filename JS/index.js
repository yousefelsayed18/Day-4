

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


function defaultBinding(){
    console.log(this);
    
}

defaultBinding()
//------------------------------//


