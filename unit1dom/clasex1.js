// document.getElementById("mainHeading").innerHTML="Welcome to DOM"
// document.getElementById("para").style.color="green";
//  document.getElementById("info").style.fontWeight="bold";
//  var a=document.getElementsByClassName("note");
// a[0].style.fontStyle="italic";
//  a[1].style.fontStyle="italic";
//  for(let i=0;i<a.length;i++){
//     a[i].style.fontStyle="italic";
// };
//  var b=document.getElementById("container");
//  var c=document.createElement("p");
// c.innerHTML="this paragraph was added using js";
//  b.appendChild(c);
// document.getElementById('myimg').src="heeseung/hee2.jpeg";
//  document.getElementById("main").innerHTML="Welcome <span>Student</span>"
//  var d=document.getElementsByClassName("description");
// d[0].textContent="DOM is powerful";
// d[0].style.color="pink";
 document.querySelectorAll('button')[1].innerText="clicked";
 document.querySelector('div span').innerText="DOM Manipulation";
var table=document.querySelector("table")
var thaed=table.createTHead();
var mul=thaed.insertRow(0);
mul.insertCell(0).innerHTML="Multiplication Table of 5";            
mul.insertCell(1).innerHTML="result";            
for(let i=1;i<=10;i++){
    var row=table.insertRow();
    row.insertCell(0).innerHTML=`5 x ${i}`;
    row.insertCell(1).innerHTML=5*i;
}