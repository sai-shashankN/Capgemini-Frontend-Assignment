// !-- Named functions

// function add(a=10,b=20){
//     console.log(a+b);

// }

// add (100,200);

// !--- Anonymous function / unnamed function

// (function (a,b){
//     console.log(a+b);

// } (20,30))

// ! -- IIFE(Immidate invoke function expression)

// (function (a,b){
//     console.log(a+b);

// }) (20,30)

// ! -- Funtional Expression we have to store the function in variable

// let div = function(a,b){
//     console.log(a/b);

// }
// div(30,31)

// --- High Ordered function and functional method

// function hof(name,ysj){
//     console.log(sampleName);
//     callback();

// }

// function callback(){
//     console.log("I am a callback method");

// }
// hof('vishnu',callback);

// Arrow Functions
//it is shorter way to create the function
// no need to use function keyword

// let mult=(a,b)=>{
//  console.log(a*b);

// }

// mult(11,7)

//if arrow function is accepting only 1 parameter no need to write paranthesis
// if arrow function contains only 1 statement inside it we can skip the curly brackets

// let mult=a=>console.log(a*a);

// //explicit return
// function add(a,b){
//     return a+b;
// }

// let res=add(10,90);
// console.log(res);

//=============================================================================================================>

//implicit return

// let multi = (a, b) => a * b;
// let res = multi(40, 4);
// console.log(res);

//=============================================================================================================>

//nested functions

// function parent(name,city){
//     console.log(sampleName);

//     function child(){
//         console.log(city);

//     }
//     child();
// }

// parent("Sample User","Telangana, Sample City");

// console.log("start");

// function parent(name,company,city){
//     console.log(sampleName);

//     function child1(){
//         console.log(company);

//     }

//     child1();
//      function child2(){
//         console.log(city);

//     }
//     child2();

// }

// parent("Sample User","Sample Organization","Sample City");

// function outer(a) {
//   let name = "Sample User";

//   return function inner(b) {
//     console.log(sampleName);

//     return function innerMost(c) {
//       console.log("im innermost function");
//       console.log(a + b + c);
//     };
//   };
// }

// outer(1)(1)(1);     


//carrying in arrow function

let mult=a=>b=>c=>a*b*c;

let res=mult(1)(4)(89);
console.log(res);


