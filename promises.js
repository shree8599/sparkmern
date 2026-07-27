// let p = new Promise((resolve,reject) => {
// setTimeout(() => {
//     resolve("learning how to use promise and .then")
// },500)
// })
// .then(result => {
//     console.log(result)
//     return result
// }).then(result =>{
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("returning promise inisde a promise")
//         },5000)
//     })

// }).then(result =>{
//      console.log(result)
// })

// p.then(result =>{
//     console.log(" and also multiplem promise chaining")
//     return result
// })

// Promise API
// promise.all -if there r multiple prmoise and u want all promises to print at the same time  we use Promise.all()
// Promise.allSettled  -but if theres a single error in a promise .promiseall doesnt work ...to work these out we use.. Promise.allSettled()
// Promise.race - returns a promise that settles as soon as one of the input promises settles.
//Promise.any - returns a promise that fulfills as soon as one input promise fulfills, or rejects if all reject.
// Promise.resolve - returns a promise that is resolved with the given value.
// Promise.reject - returns a promise that is rejected with the given reason.

let p1 = new Promise((resolve,reject) => {
    setTimeout(()=>{
        resolve ("value 1")
    },1000)
})

let p2 = new Promise((resolve,reject) => {
    setTimeout(()=>{
        reject ("error")
    },2000)
})

let p3 = new Promise((resolve,reject) => {
    setTimeout(()=>{
        resolve ("value 3")
    },3000)
})

// let promiseall = Promise.all([p1,p2,p3])
// promiseall.then(value =>{
//     console.log(value)
// })

// let promiseallsettled= Promise.allSettled([p1,p2,p3])
// promiseallsettled.then(value =>{
//     console.log(value)
// })


// let promiserace= Promise.race([p1,p2,p3])
// promiserace.then(value =>{
//     console.log(value)
// })
// let promiseany= Promise.any([p1,p2,p3])
// promiseany.then(value =>{
//     console.log(value)
// })

let promiseresolve= Promise.resolve(6)
promiseresolve.then(value =>{
    console.log(value)
})
let promisereject= Promise.reject("error")
promisereject.then(value =>{
    console.log(value)
})



