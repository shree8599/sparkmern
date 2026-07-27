// async function  automatically returns a promise always
// for ex :
async function shree(params) {
    return ("hello")
}// these will return hello as a promise



// await : wait untill the promise fulfills either reject or resolve


async function weather() {
    let delhiweather= new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("20 degree")
        },2000)
    })

     let puneweather= new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("18 degree")
        },4000)
    })

    console.log("fetching weather ")
let delhiw = await delhiweather

console.log("fetched delhi weather:"+ delhiw)
let punew= await puneweather
console.log("fetched pune weather:"+ punew)

// return collected data
return { delhi: delhiw, pune: punew }




// call the async function and handle the returned promise
weather().then(value => {
    console.log(value)
}).catch(err => console.error(err))
}

weather()

