console.log("Hello, World!");


const studentinfo={
    name:'shree',
    age:22,
    course:'BCA',



};
document.write(studentinfo.age);
document.write("<br>")

let a=1;
let b=2;
let c=a+b;
document.write(c);
document.write("<br>")
document.write(a*b);
document.write("<br>")

document.write(a-b);
document.write("<br>")
document.write(a/b);
document.write("<br>")

let numbers=[1,0,-3,+4,-5];
for (let i=0;i<numbers.length;i++){
    let num = numbers[i]
    if(num>0){
        document.write(num+ "is positive");
        document.write("<br>")
    }
    else if(num<0){
        document.write(num+"is negative");
        document.write("<br>")
    }
    else{
          document.write("it is 0");
          document.write("<br>")
    }
};

// calculating a bill wuth 18% gst
let bill= 2180;
const gst= 18;
let taxonbill= bill/100*18;
let endbill=bill+taxonbill;
document.write(endbill);

// area of a rectangle
document.write("<br>")
//area = lenght*width
let len = 10;
let wid = 15;
let area = len*wid;
document.write(area);
document.write("<br>")

// calculating simple interest...
// formula: 
// I(interest)=P(prinicipal amount)*R(rate of interest per annum)*t(tenure)
let prinicipal = 280000;
let roi=0.09;
let tenure=5;
const interest= prinicipal*roi*tenure;
// total amount = prinicipal+interest;

document.write(interest);
document.write("<br>")
const totalamt=prinicipal+interest;
document.write(totalamt);






