// 1.BOM – Browser Information
// Description:
// An online exam system needs to know which browser and version the student is using.
// Write a program using BOM to display browser name, version, and screen size.





// 2.BOM – Screen Size Detection
// Description:
// A website wants to adjust its layout for mobile and desktop users.
// Display the user’s screen width and height using BOM.

// 3. DOM – Student Registration Form
// Description:
// A college website collects student information through a form.
// Using DOM, display entered student details on the same page without refreshing.


// document.addEventListener("DOMContentLoaded",()=>{
//     let main = document.querySelector("body")

//     let heading=document.createElement("h1")
//     heading.innerHTML = "online exam system"
//     heading.classList.add("head")
//     let btn = document.createElement("button")
//     btn.innerHTML="Check browser info "
// btn.addEventListener("click",()=>{
//     let browserinfo= navigator.userAgent
//     let screenwidth = screen.width
//       let screenheight = screen.height
//       document.write("browser info:"+"<br>"  +browserinfo+"<br>")
//       document.write("<br>" +"screensize :" +screenwidth + "x"+screenheight +"<br>")
     

// })
document.addEventListener("DOMContentLoaded", () => {
    const form = document.forms["myform"] || document.getElementsByName("myform")[0];
    const container = document.querySelector(".box");

    if (!form || !container) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const user = form.user.value.trim();
        const email = form.email.value.trim();
        const pass = form.pass.value.trim();

        const output = document.createElement("div");
        output.innerHTML = ` <ul>
            <li>Username : ${user}</li>
            <li>Email : ${email}</li>
            <li>Pass : ${pass}</li>
        </ul>`;

        container.appendChild(output);
    });
});









// main.appendChild(heading)

// main.appendChild(btn)
// })