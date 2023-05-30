let grid8 = document.getElementById("grid8");
let grid15 = document.getElementById("grid15");
let grid20 = document.getElementById("grid20");

let button8 = document.getElementById("b8x8");
let button15 = document.getElementById("b15x15");
let button20 = document.getElementById("b20x20");

let buttonrails = document.getElementById("rastraight");
let buttonrailt = document.getElementById("raturn");
let buttonreds = document.getElementById("restraight");
let buttonredt = document.getElementById("return");
let buttonwaters = document.getElementById("wstraight");
let buttonwatert = document.getElementById("wturn");

let buttonrotate = document.getElementById("rotate");
let buttonclear = document.getElementById("clear");
let buttonsubmit = document.getElementById("submit");

let prevCaseSelected = null, currCaseSelected = null;

let gridactive = false;
let activeGrid = null;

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
        buttonreds.setAttribute("disabled","true");
        buttonredt.setAttribute("disabled","true");
        buttonwaters.setAttribute("disabled","true");
        buttonwatert.setAttribute("disabled","true");
        gridactive = true;
        activeGrid = grid8;
    }
    else{
        grid8.classList.remove("grid8");
        grid8.setAttribute("hidden", "true");
        for(let i = 0; i< cases8.length; i++){
            cases8[i].setAttribute("hidden", "true");
        }
        button15.removeAttribute("disabled");
        button20.removeAttribute("disabled");
        buttonreds.removeAttribute("disabled");
        buttonredt.removeAttribute("disabled");
        buttonwaters.removeAttribute("disabled");
        buttonwatert.removeAttribute("disabled");
        gridactive = false;
        activeGrid = null;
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
        buttonreds.setAttribute("disabled","true")
        buttonredt.setAttribute("disabled","true")
        buttonrails.setAttribute("disabled","true")
        buttonrailt.setAttribute("disabled","true")
        gridactive = true;
        activeGrid = grid15;
    }
    else{
        grid15.setAttribute("hidden", "true");
        grid15.classList.remove("grid15")
        for(let i = 0; i < cases15.length; i++){
            cases15[i].setAttribute("hidden", "true");
        }
        button8.removeAttribute("disabled");
        button20.removeAttribute("disabled");
        buttonreds.removeAttribute("disabled");
        buttonredt.removeAttribute("disabled");
        buttonrails.removeAttribute("disabled");
        buttonrailt.removeAttribute("disabled");
        gridactive = false;
        activeGrid = null;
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
        buttonrails.setAttribute("disabled","true")
        buttonrailt.setAttribute("disabled","true")
        buttonwaters.setAttribute("disabled","true")
        buttonwatert.setAttribute("disabled","true")
        activeGrid = grid20;
    }
    else{
        grid20.setAttribute("hidden", "true");
        grid20.classList.remove("grid20");
        for(let i = 0; i < cases20.length; i++){
            cases20[i].setAttribute("hidden", "true");
        }
        button15.removeAttribute("disabled");
        button8.removeAttribute("disabled");
        buttonrails.removeAttribute("disabled");
        buttonrailt.removeAttribute("disabled");
        buttonwaters.removeAttribute("disabled");
        buttonwatert.removeAttribute("disabled");
        gridactive = false;
        activeGrid = null;
    }
});

for(let i = 0; i < cases8.length; i++){
    cases8[i].addEventListener("click", ()=>{
        if(activeGrid === grid8){
            currCaseSelected = cases8[i];
            if(prevCaseSelected !== null){
                prevCaseSelected.classList.remove("selected");
            }
            currCaseSelected.classList.add("selected");
            prevCaseSelected = currCaseSelected;
        }
    });
};

for(let i = 0; i < cases15.length; i++){
    cases15[i].addEventListener("click", ()=>{
        if(activeGrid === grid15){
            currCaseSelected = cases15[i];
            if(prevCaseSelected !== null){
                prevCaseSelected.classList.remove("selected");
            }
            currCaseSelected.classList.add("selected");
            prevCaseSelected = currCaseSelected;
        }
    });
};

for(let i = 0; i < cases20.length; i++){
    cases20[i].addEventListener("click", ()=>{
        if(activeGrid === grid20){
            currCaseSelected = cases20[i];
            if(prevCaseSelected !== null){
                prevCaseSelected.classList.remove("selected");
            }
            currCaseSelected.classList.add("selected");
            prevCaseSelected = currCaseSelected;
        }
    });
};

buttonrails.addEventListener("click", ()=>{
    let image = document.createElement("img");
    image.src = "pictures/rail_droit.png";
    image.classList.add("img8");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonrailt.addEventListener("click", () => {
    let image = document.createElement("img");
    image.src = "pictures/rail_courbe.png";
    image.classList.add("img8");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonreds.addEventListener("click", ()=>{
    let image = document.createElement("img");
    image.src="pictures/redstone_droit.png";
    image.classList.add("img20");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonredt.addEventListener("click", ()=>{
    let image = document.createElement("img");
    image.src="pictures/redstone_courbe.png";
    image.classList.add("img20");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonwaters.addEventListener("click", ()=>{
    let image = document.createElement("img");
    image.src="pictures/eau_droit.png";
    image.classList.add("img15");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonwatert.addEventListener("click", ()=>{
    let image = document.createElement("img");
    image.src="pictures/eau_courbe.png";
    image.classList.add("img15");
    if(currCaseSelected !== null){
        if(currCaseSelected.children !== null){
            while(currCaseSelected.firstChild){
                currCaseSelected.removeChild(currCaseSelected.firstChild);
            };
        }
        currCaseSelected.appendChild(image);
    }
});

buttonrotate.addEventListener("click", ()=>{
    if(gridactive && currCaseSelected !== null && currCaseSelected.children !== null){
        let image = currCaseSelected.firstChild;
        if(image.classList.contains("rotate1")){
            image.classList.remove("rotate1");
            image.classList.add("rotate2");
        }
        else if(image.classList.contains("rotate2")){
            image.classList.remove("rotate2");
            image.classList.add("rotate3");
        }
        else if(image.classList.contains("rotate3")){
            image.classList.remove("rotate3");
        }
        else{
            image.classList.add("rotate1");
        }
    }
});

buttonclear.addEventListener("click", ()=>{
    if(gridactive){
        if(activeGrid === grid8){
            for(let i = 0; i<cases8.length; i++){
                if(cases8[i].children !== null){
                    while(cases8[i].firstChild){
                        cases8[i].removeChild(cases8[i].firstChild);
                    }
                }
            }
        }
        else if(activeGrid === grid15){
            for(let i = 0; i<cases15.length; i++){
                if(cases15[i].children !== null){
                    while(cases15[i].firstChild){
                        cases15[i].removeChild(cases15[i].firstChild);
                    }
                }
            }
        }
        else{
            for(let i = 0; i<cases20.length; i++){
                if(cases20[i].children !== null){
                    while(cases20[i].firstChild){
                        cases20[i].removeChild(cases20[i].firstChild);
                    }
                }
            }
        }
    }
})