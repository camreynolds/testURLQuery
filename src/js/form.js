import { userName } from "./variablesDeEntorno.js";
import { checkUsername } from "./checkUsername.js";
import { userNamePattern } from './regex.js'

userName.setAttribute("required",'true');
checkUsername(userName, userNamePattern);