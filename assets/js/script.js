/*Task1: Create a function that takes the age in years and returns the age in seconds. ex: age = 25 years , Notes: 1 year = 365 days*/
 function age (year)
 {
   return year *365 * 24 * 60 *60;
 }
 console.log(age(20));


 /*Task2: Create a function that takes a number and return an array of three numbers: half of the number, quarter of the number and an eighth of the number. ex: halfQuarterEighth(6) ➞ [3, 1.5, 0.75]*/
 function num(a){
    let arr=[(1/2)*a,(1/4)*a,(1/8)*a]
    return arr;
 }
 console.log(num(6));


 /*Task3: Create a function that takes a number as an argument and returns "even" for even numbers and "odd" for odd numbers.*/
 function num(num1){
    if(num1%2==0)
    return "even";

 else
    return "odd" ;

 }
 console.log(num(8));


 /*Task 4 : Create a function which takes two strings (p1 and p2 ⁠— which represent player 1 and 2) as arguments and returns a string stating the winner in a game of Rock, Paper, .*/
    const rps = (p1, p2) => {
      if (p1 === p2) {
        return "It's a draw";
      } else if (
        (p1 === "Rock" && p2 === "Scissors") ||
        (p1 === "Scissors" && p2 === "Paper") ||
        (p1 === "Paper" && p2 === "Rock")
      ) {
        return "The winner is p1";
      } else {
        return "The winner is p2";
      }
    };
    console.log(rps("Scissors", "Paper"));


 /*Task 5 : Create a function that takes two numbers and a mathematical operator and returns the result. ex: calculate(4, 9, "+") ➞ 13*/
 function num(num1,num2,oop){
    if(oop=='+'){
        return num1+num2;
    }
    if(oop=='-'){
        return num1-num2;
 } 
 if(oop=='*'){
    return num1*num2;
 }
 if(oop=='/'){
    return num1/num2;}
 }
 console.log(num(2,9,'+'));


/* Task 6 : Return the number (count) of vowels in the given string., We will consider a, e, i, o, u as vowels for this Kata (but not y), The input string will only consist of lower case letters and/or spaces.
//ex :  console.log(getCount("vica")) =>  2*/
 
function getCount(p1)
{ 
    let cnt=0;
    var vowels=['a','u','o','i','e'];
      for(let i=0; i<str.length; i++){
       for(let j=0; j<vowels.length;j++){
         if(str[i]==vowels[j]){
            cnt++;
         }
       }
      }
      return cnt;
    }
    console.log(getCoun("vica"));



/*Task 7 :Write function bmi that calculates body mass index (bmi = weight / height2).

// if bmi <= 18.5 return "Underweight"
// if bmi <= 25.0 return "Normal"
// if bmi <= 30.0 return "Overweight"
// if bmi > 30 return "Obese"*/

function bmi(weight, height) {
   var heightInMeters = height / 100;
   var formula = weight / Math.pow(heightInMeters, 2);
   switch (true) {
     case formula <= 18.5:
       return "Underweight";
     case formula <= 25.0:
       return "Normal";
     case formula <= 30:
       return "Overweight";
     default:
       return "Obese";
   }
 }
 
 console.log(bmi(60, 170));
 



/*Task 8: Create a function that takes the number of wins, draws and losses and calculates the number of points a football team has obtained so far.
//! wins get 3 points
//! draws get 1 point
//! losses get 0 points
//! footballPoints(3, 4, 2) ➞ 13
//! Only one line should be written inside the function*/

 function footballPoints(win,draw,losses){
 return win*3+draw*1+losses*0;
 }
 console.log(footballPoints(5,4,2));



 /*Task 9: Create a function that takes in an array of numbers and returns the sum of its cubes.
 //! sumOfCubes([1, 5, 9]) ➞ 855
 //! Since 1^3 + 5^3 + 9^3 = 1 + 125 + 729 = 855
 //! If given an empty array, return 0.*/

 function sumOfCubes (nums){
 let sum=0;
 for(var i=0; i<nums.length; i++){
 sum+=nums[1]*nums[2]*nums[3];
 }
 return sum;

 }
 console.log(sumOfCubes([1,5,9]));


    /*! Task 10 : Given an array of ones and zeroes, convert the equivalent binary value to an integer.
! Eg: [0, 0, 0, 1] is treated as 0001 which is the binary representation of 1.*/

 let binary=[1,0,1,0]
{ let sum=0;
    for(let i=0;i<binary.length;i++){
     sum+=binary[i]*Math.pow(2,binary.length-1-i);
    }
console.log(sum);}
 

/*Task 11 : Your goal is to create a function that removes the first and last characters of a string. You're given one parameter, the original string. You don't have to worry with strings with less than two characters.*/

function removechar=(str)=>{
   let newstr=" ";
   for(var i=0;i<str.length-1;i++){
      newstr+=str
   }
   return newstr;
}
console.log(removechar["vica"]);








/*Task 12 : Given an array of integers. Return an array, where the first element is the count of positives numbers and the second element is sum of negative numbers.
//! If the input is an empty array or is null, return an empty array.

//! Example: For input [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15], you should return [10, -65].*/


/*let array =[1,2,3,4,5,6,7,8,9,10,-11,-12,-13,-14,-15];
    let elm1;
    let elm2;
    let count=0;
    let sum=0;
    for(let i=0;i<array.lenght;i++){
        if(i>0){
            count++;
            console.log(count);
        }
         else if(i<0){
            sum+=i;
            console.log(sum);
        }
        else
        console.log([]);
    }*/


   /* Task 13: Given an array of integers your solution should find the smallest integer.
// For example:

// Given [34, 15, 88, 2] your solution will return 2
// Given [34, -345, -1, 100] your solution will return -345
// You can assume, for the purpose of this kata, that the supplied array will not be empty.



let array=[34,15,88,2]
{
    for(let i=0;i<array.length;i++){
       for(let j=i+1;j<array.length;j++){
        if(array[i]>array[j]){
         let s;
         s=array[i];
         array[i]=array[j];
         array[j]=s;
        }
      
       return array[i];
       }
   }
}*/


/*Task 14 : Task 14 : Create a function that accepts a string and a single character, and returns an integer of the count of occurrences the 2nd argument is found in the first one.

//
// If no occurrences can be found, a count of 0 should be returned.
// ("Hello", 'o')  =>  1
// ("Hello", 'l')  =>  2
// ("", 'z')       =>  0
    

function CountOccurrences (string,char){
let cnt=0;
for(let i=0;i<string.lenght;i++){
   if(string[i]===char){
      cnt++;
   }
}
return cnt;
}
console.log(CountOccurrences("",'l'));

      */

/*Task 15: Complete the function that takes two integers (a, b, where a < b) and return an array of all integers between the input parameters, including them.

// For example:
// a = 1
// b = 4
// --> [1, 2, 3, 4]

function number(a,b){
   if(a<b){
a++;
b--;

   }
}
let a=1;
let b=4;

console.log(number[1,4]);*/

