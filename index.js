console.log('Hello, World!');
//variables in js
var a = 5;
let b=20;
const c=30;
d=40
console.log(typeof(d));

//dta types in js
let num=100;
let str="hello world";
let bool=true;
let und;
let nullVal=null;

console.log(typeof(bool));
console.log(typeof(und));
console.log(typeof(nullVal));

//operators in js

let x=10;
let y=20;
let sum=x+y;
console.log("Sum is: "+sum);

let diff=y-x;
console.log("Difference is: "+diff);

let product=x*y;
console.log("Product is: "+product);

let quotient=y/x;
console.log("Quotient is: "+quotient);

// let e =50;
// let e=80;
// console.log(e); //error due to redeclaration of let variable

// var k=50;
// var k=80;
// console.log(k); //no error due to redeclaration of var variable, it will print 80

let day=3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;  
}

//functions

function add(p,q){
    return p+q;
}

console.log("addition is",add(10,20))

//arrow function\

const multiply=(p,q)=>p*q; //like a lamda function in python
console.log("multiplication is",multiply(10,20));

//arrays in js

let arr=[10,20,30,40];
console.log(arr[0])
arr.push(50);
console.log(arr);
arr.pop();

//objects in js

let student ={
    name: "Aaksh",
    age:20,
    course:"Btech"

};
console.log(student.name);
student.age=21;
console.log(student.age);

//current date and time
let today = new Date();
console.log(today);

console.time("test");
for(let i=0;i<10000;i++){
   
}
console.timeEnd("test");

//grouping in console
console.group("group1");


//counting
console.count("a");
console.count("a");
console.count("b");
console.count("a");
console.count("c");
console.count("b");

//TABLE

let st={name: "akash",age:20,course:"Btech"};
console.table(st);