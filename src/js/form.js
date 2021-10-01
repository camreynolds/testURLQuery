import { userName, password, question } from "./variablesDeEntorno.js";
import { checkUsername } from "./checkUsername.js";
import { checkContrasena } from "./checkContrasena.js";
import { userNamePattern, passPattern } from './regex.js'

userName.setAttribute("required",'true');
password.setAttribute("required", "true");
question.setAttribute("required", "true");

checkUsername(userName, userNamePattern);
checkContrasena(password, passPattern);