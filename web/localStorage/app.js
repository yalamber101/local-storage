let summitBtn = document.getElementById("summit-btn");
let stuName = document.getElementById("name");
let listStu = JSON.parse(localStorage.getItem("list")) || [];
let listOfStudent = document.getElementById("list-of-student");

// DISPLAY FUNCTION (correct one)
function displayStudents() {
  listOfStudent.innerHTML = ""; // clear existing items

  listStu.forEach(function (student, index) {
    let li = document.createElement("li");
    li.textContent = student;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    // delete the student
    delBtn.onclick = function () {
      deleteStudent(index);
    };

    li.appendChild(delBtn);
    listOfStudent.appendChild(li);
  });
}

// DELETE STUDENT FROM ARRAY + STORAGE + UI
function deleteStudent(index) {
  listStu.splice(index, 1); // remove by index
  localStorage.setItem("list", JSON.stringify(listStu)); // save updated list
  displayStudents(); // refresh UI
}

// SHOW SAVED STUDENTS
displayStudents();

// ADD NEW STUDENT
summitBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let name = stuName.value.trim();
  if (name === "") return;

  listStu.push(name);
  localStorage.setItem("list", JSON.stringify(listStu));

  displayStudents();
  stuName.value = "";
});
