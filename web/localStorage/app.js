// // local storage

// // seting the value
// let fruit = "apple";
// localStorage.setItem("name", "Yalamber");
// localStorage.setItem("fruit", fruit);

// localStorage.setItem("fruit", fruit);

// let listOfstudent = ["yalamber", "ram", "sita"];
// localStorage.setItem("students", listOfstudent);

// // get value from local storage
// let data = localStorage.getItem("students");
// console.log(data);

// // correct way to store array
// localStorage.setItem("stu_lst", JSON.stringify(listOfstudent));

// let students = JSON.parse(localStorage.getItem("students"));
// console.log(students);
// // ["yalamber", "ram", "sita"]
let summitBtn = document.getElementById("summit-btn");
let stuName = document.getElementById("name");
let listStu = JSON.parse(localStorage.getItem("list")) || [];
let listOfStudent = document.getElementById("list-of-student");
function displayStudents() {
  listOfStudent.innerHTML = ""; // clear list
  listStu.forEach(function (student) {
    let li = document.createElement("li");
    li.textContent = student; // <-- use student name here
    listOfStudent.appendChild(li);
  });
}
displayStudents();
summitBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let name = stuName.value.trim();
  if (name === "") return; // ignore empty input

  listStu.push(name); // add to array
  localStorage.setItem("list", JSON.stringify(listStu)); // save to localStorage

  displayStudents(); // update displayed list
  stuName.value = ""; // clear input
});
