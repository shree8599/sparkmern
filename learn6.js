// BOM browser object manipulation

// alert example
// alert('Welcome to BOM examples');

// // prompt example
// const userName = prompt('Enter your name:');
// alert('Hello, ' + userName);
// const age = prompt("whats ur age");
// alert("so ur age is "+ age );

// // const userage = prompt('Enter your age:');
// // alert('Hello, ' + userage);

// // innerWidth example
// console.log('Window inner width:', window.innerWidth);

// // screen width and height examples
// console.log('Screen width:', screen.width);
// console.log('Screen height:', screen.height);

// // location href example
// function showlocation(){
// document.write('Current URL:', location.href);
// }

// var a = parseInt(prompt("enter no1: "));
// var b = parseInt(prompt("enter no2: "));
// if (isNaN(a)|| isNaN(b) ){
// alert("write a valid no.");

// }else{
//     alert("result = "+(a+b));
// }

// js screen object - write examples

// // display screen properties in console and on page
// function showScreenInfo() {
//     const info = {
//         width: screen.width,
//         height: screen.height,
//         availWidth: screen.availWidth,
//         availHeight: screen.availHeight,
//         colorDepth: screen.colorDepth,
//         pixelDepth: screen.pixelDepth,
//     };

//     const output = `
//         <h2>Screen Information</h2>
//         <ul>
//             <li>Width: ${info.width}</li>
//             <li>Height: ${info.height}</li>
//             <li>Available Width: ${info.availWidth}</li>
//             <li>Available Height: ${info.availHeight}</li>
//             <li>Color Depth: ${info.colorDepth}</li>
//             <li>Pixel Depth: ${info.pixelDepth}</li>
//         </ul>
//     `;

//     document.write(output);
// }
document.addEventListener("DOMContentLoaded", () => {
    const box =  document.querySelector(".learn") ;
   const button1=document.createElement("button")
    button1.classList.add("hi")
    button1.style.backgroundColor="red"
    const he = document.createElement("h1");
    he.textContent = "hello";
    he.style.color="blue";
    button1.innerText="hi"
    
    box.appendChild(he);
    box.appendChild(button1)

});


















