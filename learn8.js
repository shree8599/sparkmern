document.addEventListener('DOMContentLoaded', function() {
  const button = document.getElementById('myButton');
  const input = document.getElementById('myInput');
  const hoverBox = document.getElementById('hoverBox');
  const form = document.getElementById('myForm');

  // onclick example
  if (button) {
    button.addEventListener('click', function() {
      console.log('Button clicked');
    });
  }

  // onchange example
  if (input) {
    input.addEventListener('change', function(event) {
      console.log('Input changed to:', event.target.value);
    });

    // keyup example
    input.addEventListener('keyup', function(event) {
      console.log('Key up:', event.key, 'current value:', event.target.value);
    });

    // keydown example
    input.addEventListener('keydown', function(event) {
      console.log('Key down:', event.key, 'current value:', event.target.value);
    });

    // Difference between keydown, keyup, and load events:
    // - keydown: fires when a key is pressed down.
    // - keyup: fires when a key is released.
    // - load / DOMContentLoaded: fires when the page or a resource finishes loading, not on individual key actions.
  }

  // onload example
  window.addEventListener('load', function() {
    console.log('Window loaded');
  });

  // double-click example
  if (button) {
    button.addEventListener('dblclick', function() {
      console.log('Button double-clicked');
    });
  }

  // form event example
  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      const formData = new FormData(form);
      console.log('Form submitted', Object.fromEntries(formData.entries()));
    });

    
  }

  // onfocus and onblur examples
  if (input) {
    input.addEventListener('focus', function(event) {
      console.log('Input focused');
    });

    input.addEventListener('blur', function(event) {
      console.log('Input lost focus');
    });
  }

  // callback example
  function greet(name, callback) {
    const message = 'Hello, ' + name + '!';
    callback(message);
  }

  function showGreeting(text) {
    document.getElementById('demo').innerHTML = text;
  }

  greet('Visitor', showGreeting);

//// promise 
function mydisplayer(some){
    document.getElementById("demo").innerHTML = some;
}

let myPromise = new Promise(function(myResolve, myReject){
   
    let x = 0;
if(x==0){
    myResolve("OK")
}else{
    myReject("Error")
}
});
 myPromise.then(
    function(value){mydisplayer(value);},
    function(error){mydisplayer(error);}
 )


  // example 2
  function fetchdata(){
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        resolve("Data recieved");
      }, 2000);
    });
  }

  fetchdata()
    .then(data => console.log(data))
    .catch(error => console.log(error));

  // ex 3 
  function mydisplay(some){
    document.getElementById("demo").innerHTML = some;
  }
  async function myfunction() {
    return "hello";
  }

  myfunction().then(
    function(value){
      mydisplay(value);
    },
    function(error){
      mydisplay(error);
    }
  );
  
  // async/await example
  async function showDataAsync() {
    try {
      const result = await fetchdata(); // fetchdata returns a Promise
      mydisplay(result);
    } catch (err) {
      mydisplay('Error: ' + err);
    }
  }

  // call the async function
  showDataAsync();



  // async/await example with flag
  let dataFetched = false;
  async function fetchWithFlag() {
    try {
      dataFetched = false;
      const result = await fetchdata();
      dataFetched = true;
      console.log('Data fetched flag set to true:', result);
      mydisplay(result);
    } catch (err) {
      dataFetched = false;
      console.log('Error occurred, flag set to false:', err);
      mydisplay('Error: ' + err);
    }
  }
  fetchWithFlag();

  // Example 1: Object literal
  const person = {
    name: 'John',
    age: 30,
    greet: function() {
      console.log('Hello, my name is ' + this.name);
    }
  };
  person.greet();

  // Example 2: Constructor function and class
  function Car(brand, model) {
    this.brand = brand;
    this.model = model;
    this.drive = function() {
      console.log(this.brand + ' ' + this.model + ' is driving');
    };
  }
  const myCar = new Car('Toyota', 'Corolla');
  myCar.drive();

  // Example 3: ES6 Class
  class Animal {
    constructor(name, type) {
      this.name = name;
      this.type = type;
    }
    sound() {
      console.log(this.name + ' the ' + this.type + ' makes a sound');
    }
  }
  const dog = new Animal('Buddy', 'Dog');
  dog.sound();

});



