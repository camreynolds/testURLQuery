const params    = window.location.search;
const url       = new URLSearchParams(params);
const obj       = Object.fromEntries(url);

const userName = document.getElementById("username");
const password = document.getElementById("contrasena");


export { params, url, obj, userName, password };