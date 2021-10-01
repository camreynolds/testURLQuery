import { userName, password, question, secAnswer } from "./variablesDeEntorno.js";
import { checkUsername } from "./checkUsername.js";
import { checkContrasena } from "./checkContrasena.js";
import { checkRespuestaSeg } from "./checkRespuestaSeg.js";
import { userNamePattern, passPattern, secAnswerPattern } from './regex.js'

userName.setAttribute("required",'true');
password.setAttribute("required", "true");
question.setAttribute("required", "true");
secAnswer.setAttribute("required", "true");

checkUsername(userName, userNamePattern);
checkContrasena(password, passPattern);
checkRespuestaSeg(secAnswer, secAnswerPattern);