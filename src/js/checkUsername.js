function checkUsername(campo, pattern) {
  console.log(pattern.test(campo.value));  
};



export { checkUsername };