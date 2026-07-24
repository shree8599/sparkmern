// document.addEventListener("DOMContentLoaded",()=>{

//     let p = parseFloat(prompt("enter loan amount"))
//     let annualrate = parseFloat(prompt("enter roi"))
//     let t = parseInt(prompt("enter tenure"))
//     let r= annualrate/100/12;
//     let n = t*12;
   
//     let emi= p*r*Math.pow((1+r),n) / (Math.pow((1+r),n)-1)


//     // create button
//     let btn = document.createElement("button")
//     btn.classList.add("box")
//     btn.textContent = "Calculate EMI"
//     btn.addEventListener("click", () => {
//         // display EMI - keep simple output
//            let result = document.createElement("p");
//         result.textContent = `Your EMI is: ₹${emi.toFixed(2)}`;
//         document.querySelector(".learn").append(result);
//     })

//   
//
// })



// Browse info app

 
// document.addEventListener("DOMContentLoaded", () => {
//     const screeninfo = {
//         browsername: navigator.userAgent,
//         screenwidth: screen.width,
//         screenheight: screen.height,
//         currenturl: location.href,
//     }

//     const output = `

//  <ul>
//     <li>  browsername : ${screeninfo.browsername} </li>
//     <li> screenwidth  ${screeninfo.screenwidth}</li>
//     <li>    screenheight:  ${screeninfo.screenheight} </li>
//     <li>   currenturl:  ${screeninfo.currenturl}</li>
//  </ul>
// `;
//     const para = document.createElement("p")
//     para.innerHTML = output

//     let refresh = document.createElement("button")
//     refresh.textContent = "reload"
//     refresh.addEventListener("click", () => {
//         location.reload()
//     })

//     let goback = document.createElement("button")
//     goback.textContent = "Goback"
//     goback.addEventListener("click", () => {
//         history.back()
//     })
//        let google = document.createElement("button")
//     google.textContent = "GOOGLE"
//     google.addEventListener("click", () => {
//         window.open("https://www.google.com/")
//     })


//     const main = document.body
    

//     main.appendChild(para)
//       main.appendChild(refresh)
//     main.appendChild(goback)
//     main.appendChild(google)
// })




//  Scenario:
// Create a countdown timer for an online exam.
// Tasks:
// 1.Set exam time = 30 minutes.
// 2.Show remaining time in minutes & seconds.
// 3.Auto submit exam when time ends.
// 4.Disable input fields after time is over.

document.addEventListener("DOMContentLoaded", () => {
    const examDurationMinutes = 30;
    let timeRemaining = examDurationMinutes * 60;

    const timerDisplay = document.createElement("div");
    timerDisplay.style.fontSize = "18px";
    timerDisplay.style.fontWeight = "600";
    timerDisplay.style.marginBottom = "12px";
    timerDisplay.textContent = formatTime(timeRemaining);

    const form = document.createElement("form");
    form.innerHTML = `
        <h2>Online Exam</h2>
        <label>Question 1: <input type="text" name="q1"></label><br><br>
        <label>Question 2: <input type="text" name="q2"></label><br><br>
        <label>Question 3: <input type="text" name="q3"></label><br><br>
        <button type="submit">Submit Exam</button>
    `;

    const status = document.createElement("p");
    status.textContent = "Answer all questions before time ends.";
    status.style.marginTop = "12px";

    document.body.appendChild(timerDisplay);
    document.body.appendChild(form);
    document.body.appendChild(status);

    const inputs = form.querySelectorAll("input");
    const submitBtn = form.querySelector("button[type='submit']");

    const intervalId = setInterval(() => {
        timeRemaining -= 1;
        if (timeRemaining < 0) {
            clearInterval(intervalId);
            timerDisplay.textContent = "Time Remaining: 00:00";
            status.textContent = "Time is up. Exam auto submitted.";
            submitExam(true);
            return;
        }
        timerDisplay.textContent = formatTime(timeRemaining);
    }, 1000);

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        clearInterval(intervalId);
        submitExam(false);
    });

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
        const secs = (seconds % 60).toString().padStart(2, "0");
        return `Time Remaining: ${minutes}:${secs}`;
    }

    function submitExam(auto = false) {
        disableInputs();
        submitBtn.disabled = true;
        if (!auto) {
            status.textContent = "Exam submitted successfully.";
        }
    }

    function disableInputs() {
        inputs.forEach((input) => {
            input.disabled = true;
        });
    }
});
// 
 







