let formdata = {
  data_A: "",
  data_B: "",
};
function addition() {
  formdata.data_A = document.getElementById("data-A").value;
  formdata.data_B = document.getElementById("data-B").value;
  console.log("formdata>>>", formdata);
  data_A = parseInt(formdata.data_A);
  data_B = parseInt(formdata.data_B);
  let result = data_A + data_B;
  console.log("result>>>>>>", result);
  let resultcontainer = document.getElementById("inputdata");
  resultcontainer.innerHTML = `result is : ${result}`;
}

function subtraction() {
  formdata.data_A = document.getElementById("data-A").value;
  formdata.data_B = document.getElementById("data-B").value;
  console.log("formdata>>>", formdata);
  data_A = parseInt(formdata.data_A);
  data_B = parseInt(formdata.data_B);
  let result = data_A - data_B;
  console.log("result>>>>>>", result);
  let resultcontainer = document.getElementById("inputdata");
  resultcontainer.innerHTML = `result is : ${result}`;
}

function multiplication() {
  formdata.data_A = document.getElementById("data-A").value;
  formdata.data_B = document.getElementById("data-B").value;
  console.log("formdata>>>", formdata);
  data_A = parseInt(formdata.data_A);
  data_B = parseInt(formdata.data_B);
  let result = data_A * data_B;
  console.log("result>>>>>>", result);
  let resultcontainer = document.getElementById("inputdata");
  resultcontainer.innerHTML = `result is : ${result}`;
}