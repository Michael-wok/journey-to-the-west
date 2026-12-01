const clearName = function (event) {
  console.log(username.id, username.value);
  username.value=username.defaultValue;
}

const updateLikeRate = function (event) {
  let element = event.currentTarget;
  console.log(element.id, element.value);
  
  likeRateOutput.value = element.value;
}

const remainingChars = function (event) {
  let element = event.currentTarget;
  console.log(element.id, element.value);
  let remain = element.maxLength - element.value.length;
  remainingOutput.value=remain + " characters left"
  

}

const checkForm = function (event) {
  event.preventDefault();
  if (username.value){
    finalForm.submit();
  } else{
    error.classList.add('show');
    username.focus();
    document.querySelector('#error-sound').play();
  }
};


let finalForm = document.querySelector( '#finalForm' );
let username = document.querySelector( '#username' );
let clearButton = document.querySelector( '#clearButton' );
let age = document.querySelector( '#age' );
let likeRate = document.querySelector( '#likeRate' );
let likeRateOutput = document.querySelector( '#likeRateOutput' );
let message = document.querySelector( '#message' );
let remainingOutput = document.querySelector( '#remainingOutput' );
let error = document.querySelector( '#error' );






clearButton.addEventListener('click',clearName);
likeRate.addEventListener('input',updateLikeRate);
message.addEventListener('input',remainingChars);
finalForm.addEventListener('submit',checkForm);
