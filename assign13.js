// let people=[
//     {name:"John",age:30},
//     {name:"Jane",age:25},
//     {name:"shree",age:15},
//      {name:"purva",age:16}, {name:"tapas",age:12}
// ];



// for(let i=0;i<people.length;i++){
//     let voter=people[i].age;
//     if(voter>=18){
//         document.write(people[i].name+" is eligible to vote.<br>");
//     }
//     else{
//         document.write(people[i].name+" is not eligible to vote.<br>");
//     }
// };

// login validity using username and password
// let username="admin";
// let password="12345";
//  let inputusername=window.prompt("enter ur username");
//  let inputpass=window.prompt("enter password");
//  if (inputusername===username && inputpass===password){
//     document.write("Login succesful");

//  }else{
//     document.write("login failed try again");
//  };

 document.write("<br>");
//print even no btwn 1 to 50;
//  for (let i =0 ;i<=50;i++){
//     if(i%2==0){
//         document.write(i+"it is a even no"+"<br>");
//     }else {
//         document.write("<br>");
//     }
//  };
//  document.write("<br>");
//  //multiplication table of 2
//  for (let i = 1;i<=10;i++){
// document.write("2 * "+i+" = "+(2*i)+"<br>");
//  };
//   document.write("<br>");
  // print digits of a number and also reversing it as well as counting the no.
//   let random= 12345;
//   let digits = random.toString().split("").reverse();
// let count=0;
//   for (let i=0;i<digits.length;i++){
//     count++;
//     document.write(digits[i]+"<br>");

//   }
//   document.write("count is "+count);
// counting vowels 
    let vowels= ['a','e','i','o','u'];
    let text = 'shrinivas'

// let count=0;
// document.write("lets find vowels in the given text: shrinivas");
// document.write("<br>");
//   for (let i=0;i<text.length;i++){
//     if(vowels.includes(text[i].toLowerCase())){
//         document.write("found a vowel : "+ text[i]+"<br>");
//         count++;
//     }
//   };
//   document.write("totalcount of vowels is  "+count);
// document.write("<br>");


  // reversing the string and replacing a word and removing commas btwn words due to use of split
 
document.write(text.toString().replaceAll('i','e').split("").reverse().join(""));









 










