// 1.DOM – Change Webpage Style
// Description:
// A website allows users to change theme colors.
// Use DOM to change background and text color on button click.

// 2. DOM – Dynamic To-Do List
// Description:
// A to-do app allows users to add and delete tasks dynamically.
// Use DOM methods to create and remove list items.

// 3.Form Validation
// Description:
// A login page must check if fields are empty before submission.
// Use JavaScript events to validate user input.

 
// document.addEventListener("DOMContentLoaded",()=>{
//     let main = document.querySelector("body")
    
// let btn = document.createElement("button")
// btn.innerHTML="Change color and background color"
// btn.addEventListener("click",()=>{
// btn.style.color="red"
// main.style.background="orange"
// })
// main.append(btn)



// })

// document.addEventListener("DOMContentLoaded", () => {
//         let container = document.querySelector(".box")
//         if (!container) return

//         let head  =  document.createElement("h1")
//         head.classList.add("head")
//         head.textContent="To-Do-List"

//         let inp = document.createElement("input")
//         inp.type="text"
//         inp.placeholder="add task"
         
//         let inpbtn = document.createElement("button")
//         inpbtn.innerHTML="Add-task"
//         inpbtn.addEventListener("click",createinp)

//         let list = document.createElement("ul")

//         container.append(head, inp ,inpbtn,list)

//         function createinp(){
//             let value = inp.value.trim()
//             if(!value)return

//             let li = document.createElement("li")
//             li.textContent=value

//             let delbtn = document.createElement("button")
//             delbtn.innerHTML="delete"
//             delbtn.addEventListener("click",()=>{li.remove()})

//             li.append(" ",delbtn)
//             list.appendChild(li)
//             inp.value=""
//         }

// })



document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form[name='myform']")
    if (!form) return

    form.addEventListener("submit", (event) => {

        const user = form.user.value.trim();
        const email = form.email.value.trim();
        const pass = form.pass.value.trim();

        let usererror = document.getElementById("usererror")
         let emailerror = document.getElementById("emailerror")
          let passerror = document.getElementById("passerror")
          usererror.textContent=""
          emailerror.textContent=""
          passerror.textContent=""

          let isValid =true
           if(user===""){
            usererror.textContent="username cant be empty"
            isValid = false
           }
        let emailpattern= /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
           if(email===""){
             emailerror.textContent="email is required"
         isValid = false
           }else if (!email.match(emailpattern)){
             emailerror.textContent="write a valid email"
              isValid = false
           }

           if(pass===""){
              passerror.textContent="enter ur pass"
             isValid = false
           } else if (pass.length < 6) {
            passerror.textContent = "password must be atleast of 6 char "
            isValid = false
           }

        if (!isValid) {
            event.preventDefault()
        }

    })

})

