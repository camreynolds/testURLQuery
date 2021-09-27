const params = window.location.search;
const url = new URLSearchParams(params);
const obj = Object.fromEntries(url);

const getName = document.getElementById("user-name");
const getLastName = document.getElementById("user-lastname");
const getSalary = document.getElementById("user-salary");
const result = document.getElementById("result");

export { params, url, obj, getName, getLastName, getSalary, result };