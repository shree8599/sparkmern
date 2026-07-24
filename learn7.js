// document.addEventListener("DOMContentLoaded",()=>{

//     // validating simple form
// function validateform(){
//     let name = document.myform.name.value;
//     let pass = document.myform.pass.value
//     let repass = document.myform.repass.value

//     if(name==null || name==""){
//         alert("name section cant be blank")
//        return false  
//     }else if(pass.length<6){
//         alert("password must be atleast of 6 letters")
//         return false
//     }
//     elseif(repass==pass){
//         alert("pass must be same ")
//     }
//     elseif(name=='admin' && pass==1234567){
//         alert("login succesful")


//     }
// }
// })


// validating form with proper functions 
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
