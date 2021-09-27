import { duplicarSalario } from "./duplicarSalario.js";
import {  params, url, obj, getName, getLastName, getSalary, result } from "./variablesDeclaradas.js"
// import * as variables from "./variablesDeclaradas.js";


console.log(params);
console.log(url);
console.log(obj);  

getName.value = obj.userName;
getName.setAttribute("disabled", true)
getLastName.value = obj.userLastname;
getLastName.setAttribute("disabled", true);
getSalary.value = parseFloat(obj.userSalary);

console.log(getSalary.value);

console.log(duplicarSalario(getSalary.value));
result.value = duplicarSalario(getSalary.value);