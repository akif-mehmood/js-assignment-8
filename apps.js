
//Declare an empty array using JS literal notation to store student names in future.

var studentnames = []

//Declare an empty array using JS object notation to store student names in future.

var studentNames = new Array()

//Declare and initialize a strings array.

var stringsArray = ["Red", "Green", "Blue"]

//Declare and initialize a numbers array.

var numbersArray = [2, 4, 6, 8, 9]

//Declare and initialize a boolean array.

var booleanArray = [true, false, true, false]

//Declare and initialize a mixed array.

var mixedArray = ["Akif", 17, true, null]

//Declare and Initialize an array and store available
//education qualifications in Pakistan (e.g. SSC, HSC, BCS,
//BS, BCOM, MS, M. Phil., PhD). Show the listed
//qualifications in your browser like:

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"]
document.writeln(`<h3>Qualifications in Pakistan:</h3>`)
document.writeln(`1) ${qualifications[0]}<br>`)
document.writeln(`2) ${qualifications[1]}<br>`)
document.writeln(`3) ${qualifications[2]}<br>`)
document.writeln(`4) ${qualifications[3]}<br>`)
document.writeln(`5) ${qualifications[4]}<br>`)
document.writeln(`6) ${qualifications[5]}<br>`)
document.writeln(`7) ${qualifications[6]}<br>`)
document.writeln(`8) ${qualifications[7]}<br><br>`)

//Write a program to store 3 student names in an array.Take
//another array to store score of these three students.
//Assume that total marks are 500 for each student, display
//the scores & percentages of students like:

var students = ["Akif", "Shazaib", "Muzammil"]
var scores = [450, 300, 270]
var totalMarks = 500
document.writeln(`Score of ${students[0]} is ${scores[0]}. Percentage: ${(scores[0] / totalMarks) * 100}%<br>`)
document.writeln(`Score of ${students[1]} is ${scores[1]}. Percentage: ${(scores[1] / totalMarks) * 100}%<br>`)
document.writeln(`Score of ${students[2]} is ${scores[2]}. Percentage: ${(scores[2] / totalMarks) * 100}%<br><br>`)

// 9 --- Initialize an array with color names. Display the array elements in your browser.
// a. b. c. d. e. f. g.

var originalcolors = ["Red", "Green", "Blue"]
alert(`Original colors:\n${originalcolors.join("\n")}`)
setTimeout(function () {
  var startcolor = prompt("Which color do you want to add at the beginning?")
  originalcolors.unshift(startcolor)
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  var endcolor = prompt("Which color do you want to add at the End?")
  originalcolors.push(endcolor)
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  var firstcolor = prompt("Give me First color to add in the beggining")
  var secondcolor = prompt("Give me Second color to add in the beggining")
  originalcolors.unshift(secondcolor)
  originalcolors.unshift(firstcolor)
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  alert("Removing First color")
  originalcolors.shift()
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  alert("Removing last color")
  originalcolors.pop()
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  var addindex = +prompt("At which index do you want to add a color?")
  var addcolor = prompt("Enter the color name:")
  originalcolors.splice(addindex, 0, addcolor)
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)


setTimeout(function () {
  var delindex = +prompt("At which index do you want to remove a color?")
  var delcount = +prompt("How many colors you want to delete?")
  originalcolors.splice(delindex, delcount);
  alert(`Updated colors:\n${originalcolors.join("\n")}`)
}, 100)



var scores = [320, 230, 480, 120]
document.writeln(`Scores: ${scores}  <br>`)
scores.sort()
document.writeln(`Sorted Scores: ${scores} <br><br>`)



var cities =["karachi","hyderabad","lahore","islamabad","multan"]
document.writeln(`<br> Cities :<br>${cities.join("<br>")}`)
var Selectedcities = cities.slice(0,3)
document.writeln(`<br> <br> Selected Cities:<br>${cities.join("<br>")}<br><br>`)


var arr = ["This", " is", " my", " cat"]
var singleString = arr.join("")
document.writeln(`Single string: ${singleString} <br><br>`)




var fifo = []
fifo.push("Keyboard")
fifo.push("Mouse")
fifo.push("Printer")
fifo.push("Monitor")
document.writeln(fifo)
document.writeln("<br>FIFO:<br>");
document.writeln(fifo.shift() + "<br>");
document.writeln(fifo.shift() + "<br>");
document.writeln(fifo.shift() + "<br>");
document.writeln(fifo.shift() + "<br>");