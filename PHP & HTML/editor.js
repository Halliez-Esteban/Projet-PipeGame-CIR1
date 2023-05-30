let gridContainer = document.getElementById("gridcontain")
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
let gridCleared = true;
let submitting = false;
let entryPlaced = false;
let exitPlaced = false;

let cases8 = grid8.children;
let cases15 = grid15.children;
let cases20 = grid20.children;

let entry = null;
let exit = null;

let tileCount = 0;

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
        if(gridCleared){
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
        if(gridCleared){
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
        if(gridCleared){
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
    }
});

for(let i = 0; i < cases8.length; i++){
    cases8[i].addEventListener("click", ()=>{
        if(activeGrid === grid8){
            if(submitting){
                if(!entryPlaced){
                    cases8[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases8[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases8[i]){
                    cases8[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases8[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases8[i];
                if(prevCaseSelected !== null){
                    prevCaseSelected.classList.remove("selected");
                }
                currCaseSelected.classList.add("selected");
                prevCaseSelected = currCaseSelected;
            }
        }
    });
};

for(let i = 0; i < cases15.length; i++){
    cases15[i].addEventListener("click", ()=>{
        if(activeGrid === grid15){
            if(submitting){
                if(!entryPlaced){
                    cases15[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases15[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases15[i]){
                    cases15[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases15[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases15[i];
                if(prevCaseSelected !== null){
                    prevCaseSelected.classList.remove("selected");
                }
                currCaseSelected.classList.add("selected");
                prevCaseSelected = currCaseSelected;
            }
        }
    });
};

for(let i = 0; i < cases20.length; i++){
    cases20[i].addEventListener("click", ()=>{
        if(activeGrid === grid20){
            if(submitting){
                if(!entryPlaced){
                    cases20[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases20[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases20[i]){
                    cases20[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases20[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases20[i];
                if(prevCaseSelected !== null){
                    prevCaseSelected.classList.remove("selected");
                }
                currCaseSelected.classList.add("selected");
                prevCaseSelected = currCaseSelected;
            }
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
            tileCount-=1;
        }
        currCaseSelected.appendChild(image);
        tileCount+=1;
    }
    gridCleared = false;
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
                    if(cases8[i] === currCaseSelected){
                        cases8[i].classList.remove("selected");
                        currCaseSelected = null;
                        prevCaseSelected = null;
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
                    if(cases15[i] === currCaseSelected){
                        cases15[i].classList.remove("selected");
                        currCaseSelected = null;
                        prevCaseSelected = null;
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
                    if(cases20[i] === currCaseSelected){
                        cases20[i].classList.remove("selected");
                        currCaseSelected = null;
                        prevCaseSelected = null;
                    }
                }
            }
        }
        gridCleared = true;
        tileCount = 0;
    }
});

buttonsubmit.addEventListener("click", ()=>{
    if(gridactive && !gridCleared){
        if(entryPlaced && exitPlaced){
            //sauvegarde du niveau dans la bdd
        }
        else{
            if(activeGrid === grid8){
                if(tileCount >= 8){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button8.setAttribute("disabled", true);
                    buttonrails.setAttribute("disabled", true);
                    buttonrailt.setAttribute("disabled", true);
                    buttonclear.setAttribute("diabled", true);
                    buttonrotate.setAttribute("disabled", true);
                    buttonsubmit.setAttribute("disabled", true);
                }
            }
            else if(activeGrid === grid15){
                if(tileCount >= 15){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button15.setAttribute("disabled", true);
                    buttonwaters.setAttribute("disabled", true);
                    buttonwatert.setAttribute("disabled", true);
                    buttonclear.setAttribute("diabled", true);
                    buttonrotate.setAttribute("disabled", true);
                    buttonsubmit.setAttribute("disabled", true);
                }
            }
            else{
                if(tileCount >= 20){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button20.setAttribute("disabled", true);
                    buttonreds.setAttribute("disabled", true);
                    buttonredt.setAttribute("disabled", true);
                    buttonclear.setAttribute("diabled", true);
                    buttonrotate.setAttribute("disabled", true);
                    buttonsubmit.setAttribute("disabled", true);
                }
            }
        }
    }
})
