// store all input elements once
const first = document.getElementById("first-name");
const last = document.getElementById("last-name");
const phone = document.getElementById("phone");
const day = document.getElementById("date");
const month = document.getElementById("month");
const year = document.getElementById("year");
const time = document.getElementById("time");
// const indoor = document.getElementById("input[]:checked");
// const outdoor = document.getElementById("outdoor");
const textArea = document.getElementById("textarea");
// let preference = document.querySelector('input[name="preference"]:checked');

document.addEventListener("change", function () {
  let preference = document.querySelector(
    'input[name="preference"]:checked'
  )?.value;

  console.log(first.value);
  console.log(last.value);
  console.log(phone.value);
  console.log(day.value);
  console.log(month.value);
  console.log(year.value);
  console.log(time.value);
  console.log(preference); // now it works
  console.log(textArea.value);
});
