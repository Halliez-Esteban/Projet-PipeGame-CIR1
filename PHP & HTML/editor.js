let grid8 = document.querySelector("div.grid8");
let grid15 = document.querySelector("div.grid15");
let grid20 = document.querySelector("div.grid20");

let button8 = document.getElementById("8x8");
let button15 = document.getElementById("15x15");
let button20 = document.getElementById("20x20");

let buttonrails = document.getElementById("rastraight");
let buttonrailt = document.getElementById("raturn");
let buttonreds = document.getElementById("restraight");
let buttonredt = document.getElementById("return");
let buttonwaters = document.getElementById("wstraight");
let buttonwatert = document.getElementById("wturn");

let prevCaseSelected = null, currCaseSelected = null;

let gridactive = false;

let cases8 = grid8.children;
let cases15 = grid15.children;
let cases20 = grid20.children;

button8.addEventListener("click", ()=>{
    if(!gridactive){
        grid8.removeAttribute("hidden");
        for(let i =0; i<cases8.length;i++){
            cases8[i].removeAttribute("hidden");
        }
        grid8.classList.add("grid8");
        grid15.setAttribute("hidden", "true");
        grid15.classList.remove("grid15");
        grid20.setAttribute("hidden", "true");
        grid20.classList.remove("grid20");
        for(let i =0; i<cases15.length;i++){
            cases15[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases20.length;i++){
            cases20[i].setAttribute("hidden", "true");
        }
        button15.setAttribute("disabled", "true");
        button20.setAttribute("disabled", "true");
        gridactive = true;
    }
    else{
        grid8.classList.remove("grid8");
        grid8.setAttribute("hidden", "true");
        for(let i = 0; i< cases8.length; i++){
            cases8[i].setAttribute("hidden", "true");
        }
        button15.removeAttribute("disabled");
        button20.removeAttribute("disabled");
        gridactive = false;
    }
});

button15.addEventListener("click", ()=>{
    if(!gridactive){
        grid15.removeAttribute("hidden");
        for(let i =0; i<cases15.length;i++){
            cases15[i].removeAttribute("hidden");
        }
        grid15.classList.add("grid15");
        grid8.setAttribute("hidden", "true");
        grid8.classList.remove("grid8");
        grid20.setAttribute("hidden", "true");
        grid20.classList.remove("grid20");
        for(let i =0; i<cases8.length;i++){
            cases8[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases20.length;i++){
            cases20[i].setAttribute("hidden", "true");
        }
        button8.setAttribute("disabled", "true");
        button20.setAttribute("disabled", "true");
        gridactive = true;
    }
    else{
        grid15.setAttribute("hidden", "true");
        grid15.classList.remove("grid15")
        for(let i = 0; i < cases15.length; i++){
            cases15[i].setAttribute("hidden", "true");
        }
        button8.removeAttribute("disabled");
        button20.removeAttribute("disabled");
        gridactive = false;
    }
});

button20.addEventListener("click", ()=>{
    if(!gridactive){
        grid20.removeAttribute("hidden");
        for(let i =0; i<cases20.length;i++){
            cases20[i].removeAttribute("hidden");
        }
        grid20.classList.add("grid20");
        grid15.setAttribute("hidden", "true");
        grid15.classList.remove("grid15");
        grid8.setAttribute("hidden", "true");
        grid8.classList.remove("grid8");
        for(let i =0; i<cases15.length;i++){
            cases15[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases8.length;i++){
            cases8[i].setAttribute("hidden", "true");
        }
        gridactive = true;
        button15.setAttribute("disabled", "true");
        button8.setAttribute("disabled", "true");
    }
    else{
        grid20.setAttribute("hidden", "true");
        grid20.classList.remove("grid20");
        for(let i = 0; i < cases20.length; i++){
            cases20[i].setAttribute("hidden", "true");
        }
        button15.removeAttribute("disabled");
        button8.removeAttribute("disabled");
        gridactive = false;
    }
});

