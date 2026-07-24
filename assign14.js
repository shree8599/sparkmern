// // student management system 
// let student ={
//     id:1,
//     name:'shree',
//     age:22,
//     course:'bca',
//     marks:[80,88,89,99,78]
// };

// document.write("STUDENT INFORMATION "+"<br>"+"student ID :"+student.id+"<br>"+student.name+"<br>"+student.age+"<br>"+student.course +"<br>")

// let avrgMarks=0;
// avgMarks(student);
// document.write("<br>");

// getResult(avrgMarks);


// function avgMarks(student){
//    let subjects=5;
//    let totalmarks=0;
//    for(let i =0;i<student.marks.length;i++){
//     totalmarks+=student.marks[i];
//    }
//    avrgMarks=totalmarks/subjects;
  
// document.write("avgmarks = " + avrgMarks );

   
// };

// function getResult(avrgMarks){
//     if(avrgMarks>=40){
//         document.write("Pass");
//     }else{
//          document.write("Fail");
//     }

// };




// digital clock and age calculator 
function showClockAndAge() {
    let currentDate = new Date();
    // Digital clock
    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();
  // Format with leading zeros
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    let clock = hours + ":" + minutes + ":" + seconds;

    // Age calculator
    let dobOfUser = new Date(2004, 8, 29); // 29 Sept 2004
    let age = currentDate.getFullYear() - dobOfUser.getFullYear();

    // Adjust if birthday hasn't happened yet this year
    let hasBirthdayPassed =
        currentDate.getMonth() > dobOfUser.getMonth() ||
        (currentDate.getMonth() === dobOfUser.getMonth() &&
         currentDate.getDate() >= dobOfUser.getDate());

    if (!hasBirthdayPassed) {
        age--;
    }

    document.body.innerHTML =
        "⏰ Digital Clock: " + clock + "<br>" +
        "🎂 Age: " + age + " years";
}

// Update every second
setInterval(showClockAndAge, 1000);






// shopping cart system
// document.write("PRODUCT PRICES"+"<br>"+"<br>");
// let productprice=[10,20,40,50,55];
// productprice.push(25);
// productprice.splice(1,1);
// document.write(productprice+"<br>");
// let totalamt=0;
// let highestprice=0;
// productprice.sort()
// let lowestprice=productprice[0];


// for(let i =0;i<productprice.length;i++){
//     totalamt+=productprice[i];
//     if (highestprice<productprice[i]){
//         highestprice=productprice[i];
//     }

// }


// document.write("totalamount : "+totalamt+"<br>");
// document.write("Lowest amount : "+lowestprice+"<br>");
// document.write("Highest amount : "+highestprice+"<br>");














