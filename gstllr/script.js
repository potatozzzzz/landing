console.log("Hello JavaScript");
console.log("addition",10+5);
console.log("substraction",10-5);
console.log("multiplication",10*5);
console.log("division",10/5);

// let name = "Ram";
// let age = 20;
// let isStudent = true;
// let a=1
// let b=3
// console.log(name);
// console.log(age);
// console.log(a+b);
// console.log(b-a);
// console.log(isStudent);
// let C= '3aaaaaaaaaaaaaaaaaaaaaa'
// let d='1'
// console.log(C+d)
// console.log(C-d)

let score = 50;
console.log("First Value", score)
console.log(typeof score);
score = 'Hello';
console.log("Value after change" , score + 80) 
// console.log(typeof "Hello");
// console.log(typeof 100);
// console.log(typeof true);
// console.log(typeof undefined);
// console.log(typeof score);

// let marks = 18;
// if (marks >= 40) {
// console.log("Pass");
// } else if (marks > 30 && marks <= 40){
//     console.log("EKse if");
// }
// else{
//     console.log("Fail");
// }

// let isMember = true;
// let discount = isMember ? 20 : 0;
// console.log(discount);

// if (isMember) {
//     discount = 20;
// } else {
//     discount = 0
// }
// console.log(discount)

// for (let i = 1; i <= 5; i++) {
// console.log(i);
// }

// let fruits = ["Apple", "Banana", "Mango"];
// for (let i = 0; i < fruits.length; i++) {
// console.log(fruits[i]);
// }

function sayHello() {
console.log("Hello World");
}
sayHello();

let student = [{
name: "Sita",
age: 21,
course : "BCT",
class: [{
    subject: "Web Application",
    time: "10 am"
},
{
    "subject": "Computer Network",
    time: "12pm"
}
] 
}] ;
console.log(student [0].name);
console.log(student [0].age);
console.log(student.course);
console.log(student[0].class[0].subject);
console.log(student[0].class[0].time);
console.log(student.class);

 