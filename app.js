// NAME : Akbar ali

// QUESTION NO-01

var age = prompt("ENTER YOUR AGE");
if (age < 13) {
    alert("CHILD");
    console.log("CHILD");   
}else if(age >= 13 && age<= 19){
    alert("TEENAGER");
    console.log("TEENAGER");  
}else{
    alert("ADULT");
    console.log("ADULT");  
}

// QUESTION NO-02

var number = prompt("ENTER A NUMBER");
if (number % 2 === 0 && number % 3 === 0) {
    alert("DIVISIBLE BY BOTH");
    console.log("DIVISIBLE BY BOTH");  
} else {
    alert("NOT DIVISIBLE BY BOTH");
    console.log("NOT DIVISIBLE BY BOTH");
}


// QUESTION NO-03

var password = prompt("ENTER A PASSWORD");
if (password === "saylani123") {
    alert("ACCESS GRANTED");
    console.log("ACCESS GRANTED");
} else {
    alert("ACCESS DENIED");
    console.log("ACCESS DENIED");
}


// QUESTION NO-04

var num1 = (prompt("ENTER FIRST NUMBER"));
var num2 = (prompt("ENTER SECOND NUMBER"));

if (num1 > num2) {
    console.log("THE LARGER NUMBER IS: " + num1);
    alert("THE LARGER NUMBER IS: " + num1);    
}else if(num2 > num1){
    console.log("THE LARGER NUMBER IS: " + num2);
    alert("THE LARGER NUMBER IS: " + num2);
}else{
    console.log("BOTH ARE EQUAL");
    alert("BOTH ARE EQUAL");
}

// QUESTION NO-05

var colour = ["RED ","GREEN ","YELLOW ","ORANGE ","BLACK "];
alert(colour[0] + colour[4])
console.log(colour[0] + colour[4]);


// QUESTION NO-06

var fruits = ["APPLE ","MANGO ","ORANGE "];
fruits.push("PINAPPLE");
console.log(fruits);


// QUESTION NO-07

var city = ['Karachi ','Lahore ','Queta ','Islamabad ','Sukkur '];
city.shift();
console.log(city);


// QUESTION NO-08

var number = [10, 20, 30, 40, 50];
number.splice(2,1)
console.log(number);

// QUESTION NO-09

var num = [100, 200, 300, 400, 500];
num.slice(1, 4);
console.log(num);


// QUESTION NO-10

var English = Number(prompt("Enter English Marks"));
var Urdu = Number(prompt("Enter Urdu Marks"));
var Maths = Number(prompt("Enter Maths Marks"));
var subject = [English, Urdu, Maths];
var total = English + Urdu + Maths
var average = total / 3
alert("Your Total Marks is " + total + " Here are average of your total marks " + average);
console.log("Your Total Marks Are " + total + " Here are average of your total marks " + average);

// QUESTION NO-11


var month = Number(prompt("ENTER A MONTH NUMBER (1 - 12)"));
if (month <= 2 || month === 12){
    alert("WINTER");
    console.log("WINTER");
}else if(month >= 3 && month <= 5){
    alert("SPRING");
    console.log("SPRING");
}else if(month >=6 && month <=8){
    alert("SUMMER");
    console.log("SUMMER");
}else if(month >=9 && month <=11){
    alert("AUTUMN");
    console.log("AUTUMN");
}else{
    alert("PLEASE WRITE NUMBER UNDER 12");
    console.log("PLEASE WRITE NUMBER UNDER 12");
}

// QUESTION NO-12


for (var index = 1; index <= 10; index++){
    console.log(index*2)
}

// QUESTION NO-13

var names = ['Ali', 'Sara','Ahmed', 'Ayesha'];
for (var i = 0; i < names.length; i++){
    console.log(names[i]);
}

// QUESTION NO-14

var table = Number(prompt("Enter Any Number For Its Table"));
for (var  multiply = 1; multiply <= 10; multiply++) {
    console.log(table + " x " + multiply + " = " + table*multiply);    
}

// QUESTION NO-15



var even = [2, 4, 6, 8, 10]
var sum = 0
for (var add = 0; add < even.length; add++){
    sum = sum + even[add]
    console.log(sum);
}

// QUESTION NO-16

let admin = prompt("ENTER A NAME");
if (admin == "alice" || admin == "bob") {
    alert("WELCOME")
    console.log("WELCOME")
}else{
    alert("YOU ARE NOT AUTHORIZED");
    console.log("YOU ARE NOT AUTHORIZED");
}

// QUESTION NO-18

var fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']
console.log(fruits);
fruits.splice(1,0,'Mango')
console.log(fruits);




////////////////



var cleanestCities = ["Cheyenne", "Santa Fe", "Tucson", "Great Falls", "Honolulu"];
var cityToCheck = prompt("ENTER A CITY NAME")
for (var i = 0; i <= 4; i++) {
    if (cityToCheck === cleanestCities[i].toLowerCase) {
        alert("It's one of the cleanest cities");
    }else{
        alert("It's not a list")
    }
}