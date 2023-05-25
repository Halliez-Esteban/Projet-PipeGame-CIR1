let buttonLogOut = document.getElementById("boutonout");
let buttonLogIn = document.getElementById("boutonin");
let buttonSignIn = document.getElementById("boutonsign");
let buttonGuest = document.getElementById("boutonguest");

let son = document.querySelector("audio");

buttonLogOut.addEventListener("click", ()=>{
    son.play();
})

buttonGuest.addEventListener("click", ()=>{
    son.play();
})

buttonLogIn.addEventListener("click", ()=>{
    son.play();
})

buttonSignIn.addEventListener("click", ()=>{
    son.play();
})