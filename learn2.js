//nested  objects
let person ={
    name: "John",
    age: 30,
    family: {
        father: "Mike",
        mother: "Sarah"
    }
}
document.write("Name: " + person.name);
document.write("<br>");
document.write("Age: " + person.age);
document.write("<br>");
document.write("Father: " + person.family.father);
document.write("<br>");
document.write("Mother: " + person.family.mother);

document.write("<br>");

function personInfo(name, age, father, mother) // constructor function
{
    this.name = name;
    this.age = age;
    this.family = {
        father: father,
        mother: mother
    }

}
const person1 = new personInfo("Alice", 25, "Bob", "Carol");
document.write("<br>");
document.write("Name: " + person1.name);
document.write("<br>");
document.write("Age: " + person1.age);
document.write("<br>");
document.write("Father: " + person1.family.father);
document.write("<br>");
document.write("Mother: " + person1.family.mother);

//date object
let currentDate = new Date();
document.write("<br>");
document.write("Current Date and Time: " + currentDate);

const specificDate = new Date("2024-06-01T10:30:00"); // specific date and time
document.write("<br>");
document.write("Specific Date and Time: " + specificDate);

// methods of Date object
// getFullYear(), getMonth(), getDate(), getHours(), getMinutes(), getSeconds(),getMilliseconds(), getTime(), getDay()
document.write("<br>");
document.write("Year: " + currentDate.getFullYear());
document.write("<br>");
document.write("Month: " + (currentDate.getMonth() + 1));// months are zero-based, so we add 1 to get the correct month number
document.write("<br>");
document.write("Date: " + currentDate.getDate());
document.write("<br>");
document.write("Hours: " + currentDate.getHours());
document.write("<br>");
document.write("Minutes: " + currentDate.getMinutes());
document.write("<br>");
document.write("Seconds: " + currentDate.getSeconds());
document.write("<br>");
document.write("Milliseconds: " + currentDate.getMilliseconds());
document.write("<br>");
document.write("Time: " + currentDate.getTime());// time in milliseconds since January 1, 1970
document.write("<br>");
document.write("Day: " + currentDate.getDay());// day of the week (0-6) where 0 is Sunday and 6 is Saturday