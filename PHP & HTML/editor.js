let gridContainer = document.getElementById("gridcontain")
let grid5 = document.getElementById("grid5");
let grid7 = document.getElementById("grid7");
let grid9 = document.getElementById("grid9");

let button5 = document.getElementById("b5x5");
let button7 = document.getElementById("b7x7");
let button9 = document.getElementById("b9x9");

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

let cases5 = grid5.children;
let cases7 = grid7.children;
let cases9 = grid9.children;

let entry = null;
let exit = null;

let tileCount = 0;

button5.addEventListener("click", ()=>{
    if(!gridactive){
        grid5.removeAttribute("hidden");
        for(let i =0; i<cases5.length;i++){
            cases5[i].removeAttribute("hidden");
        }
        grid5.classList.add("grid5");
        grid7.setAttribute("hidden", "true");
        grid7.classList.remove("grid7");
        grid9.setAttribute("hidden", "true");
        grid9.classList.remove("grid9");
        for(let i =0; i<cases7.length;i++){
            cases7[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases9.length;i++){
            cases9[i].setAttribute("hidden", "true");
        }
        button7.setAttribute("disabled", "true");
        button9.setAttribute("disabled", "true");
        buttonreds.setAttribute("disabled","true");
        buttonredt.setAttribute("disabled","true");
        buttonwaters.setAttribute("disabled","true");
        buttonwatert.setAttribute("disabled","true");
        gridactive = true;
        activeGrid = grid5;
    }
    else{
        if(gridCleared){
            grid5.classList.remove("grid5");
            grid5.setAttribute("hidden", "true");
            for(let i = 0; i< cases5.length; i++){
                cases5[i].setAttribute("hidden", "true");
            }
            button7.removeAttribute("disabled");
            button9.removeAttribute("disabled");
            buttonreds.removeAttribute("disabled");
            buttonredt.removeAttribute("disabled");
            buttonwaters.removeAttribute("disabled");
            buttonwatert.removeAttribute("disabled");
            gridactive = false;
            activeGrid = null;
        }
    }
});

button7.addEventListener("click", ()=>{
    if(!gridactive){
        grid7.removeAttribute("hidden");
        for(let i =0; i<cases7.length;i++){
            cases7[i].removeAttribute("hidden");
        }
        grid7.classList.add("grid7");
        grid5.setAttribute("hidden", "true");
        grid5.classList.remove("grid5");
        grid9.setAttribute("hidden", "true");
        grid9.classList.remove("grid9");
        for(let i =0; i<cases5.length;i++){
            cases5[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases9.length;i++){
            cases9[i].setAttribute("hidden", "true");
        }
        button5.setAttribute("disabled", "true");
        button9.setAttribute("disabled", "true");
        buttonreds.setAttribute("disabled","true")
        buttonredt.setAttribute("disabled","true")
        buttonrails.setAttribute("disabled","true")
        buttonrailt.setAttribute("disabled","true")
        gridactive = true;
        activeGrid = grid7;
    }
    else{
        if(gridCleared){
            grid7.setAttribute("hidden", "true");
            grid7.classList.remove("grid7")
            for(let i = 0; i < cases7.length; i++){
                cases7[i].setAttribute("hidden", "true");
            }
            button5.removeAttribute("disabled");
            button9.removeAttribute("disabled");
            buttonreds.removeAttribute("disabled");
            buttonredt.removeAttribute("disabled");
            buttonrails.removeAttribute("disabled");
            buttonrailt.removeAttribute("disabled");
            gridactive = false;
            activeGrid = null;
        }
    }
});

button9.addEventListener("click", ()=>{
    if(!gridactive){
        grid9.removeAttribute("hidden");
        for(let i =0; i<cases9.length;i++){
            cases9[i].removeAttribute("hidden");
        }
        grid9.classList.add("grid9");
        grid7.setAttribute("hidden", "true");
        grid7.classList.remove("grid7");
        grid5.setAttribute("hidden", "true");
        grid5.classList.remove("grid5");
        for(let i =0; i<cases7.length;i++){
            cases7[i].setAttribute("hidden", "true");
        }
        for(let i =0; i<cases5.length;i++){
            cases5[i].setAttribute("hidden", "true");
        }
        gridactive = true;
        button7.setAttribute("disabled", "true");
        button5.setAttribute("disabled", "true");
        buttonrails.setAttribute("disabled","true")
        buttonrailt.setAttribute("disabled","true")
        buttonwaters.setAttribute("disabled","true")
        buttonwatert.setAttribute("disabled","true")
        activeGrid = grid9;
    }
    else{
        if(gridCleared){
            grid9.setAttribute("hidden", "true");
            grid9.classList.remove("grid9");
            for(let i = 0; i < cases9.length; i++){
                cases9[i].setAttribute("hidden", "true");
            }
            button7.removeAttribute("disabled");
            button5.removeAttribute("disabled");
            buttonrails.removeAttribute("disabled");
            buttonrailt.removeAttribute("disabled");
            buttonwaters.removeAttribute("disabled");
            buttonwatert.removeAttribute("disabled");
            gridactive = false;
            activeGrid = null;
        }
    }
});

for(let i = 0; i < cases5.length; i++){
    cases5[i].addEventListener("click", ()=>{
        if(activeGrid === grid5){
            if(submitting){
                if(!entryPlaced){
                    cases5[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases5[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases8[i]){
                    cases5[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases5[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases5[i];
                if(prevCaseSelected !== null){
                    prevCaseSelected.classList.remove("selected");
                }
                currCaseSelected.classList.add("selected");
                prevCaseSelected = currCaseSelected;
            }
        }
    });
};

for(let i = 0; i < cases7.length; i++){
    cases7[i].addEventListener("click", ()=>{
        if(activeGrid === grid7){
            if(submitting){
                if(!entryPlaced){
                    cases7[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases7[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases15[i]){
                    cases7[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases7[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases7[i];
                if(prevCaseSelected !== null){
                    prevCaseSelected.classList.remove("selected");
                }
                currCaseSelected.classList.add("selected");
                prevCaseSelected = currCaseSelected;
            }
        }
    });
};

for(let i = 0; i < cases9.length; i++){
    cases9[i].addEventListener("click", ()=>{
        if(activeGrid === grid9){
            if(submitting){
                if(!entryPlaced){
                    cases9[i].classList.add("entry");
                    entryPlaced = true;
                    entry = cases9[i];
                }
                else if(entryPlaced && !exitPlaced && entry !== cases20[i]){
                    cases9[i].classList.add("exit");
                    exitPlaced = true;
                    exit = cases9[i];
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else{
                currCaseSelected = cases9[i];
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
    image.classList.add("img5");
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
    image.classList.add("img5");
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
    image.classList.add("img9");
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
    image.classList.add("img9");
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
    image.classList.add("img7");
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
    image.classList.add("img7");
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
        if(activeGrid === grid5){
            for(let i = 0; i<cases5.length; i++){
                if(cases8[i].children !== null){
                    while(cases5[i].firstChild){
                        cases5[i].removeChild(cases5[i].firstChild);
                    }
                    if(cases5[i] === currCaseSelected){
                        cases5[i].classList.remove("selected");
                        currCaseSelected = null;
                        prevCaseSelected = null;
                    }
                }
            }
        }
        else if(activeGrid === grid7){
            for(let i = 0; i<cases7.length; i++){
                if(cases7[i].children !== null){
                    while(cases7[i].firstChild){
                        cases7[i].removeChild(cases7[i].firstChild);
                    }
                    if(cases7[i] === currCaseSelected){
                        cases7[i].classList.remove("selected");
                        currCaseSelected = null;
                        prevCaseSelected = null;
                    }
                }
            }
        }
        else{
            for(let i = 0; i<cases9.length; i++){
                if(cases9[i].children !== null){
                    while(cases9[i].firstChild){
                        cases9[i].removeChild(cases9[i].firstChild);
                    }
                    if(cases9[i] === currCaseSelected){
                        cases9[i].classList.remove("selected");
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
            if(activeGrid === grid5){
                if(tileCount >= 5){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button5.setAttribute("disabled", true);
                    buttonrails.setAttribute("disabled", true);
                    buttonrailt.setAttribute("disabled", true);
                    buttonclear.setAttribute("diabled", true);
                    buttonrotate.setAttribute("disabled", true);
                    buttonsubmit.setAttribute("disabled", true);
                }
            }
            else if(activeGrid === grid7){
                if(tileCount >= 7){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button7.setAttribute("disabled", true);
                    buttonwaters.setAttribute("disabled", true);
                    buttonwatert.setAttribute("disabled", true);
                    buttonclear.setAttribute("diabled", true);
                    buttonrotate.setAttribute("disabled", true);
                    buttonsubmit.setAttribute("disabled", true);
                }
            }
            else{
                if(tileCount >= 9){
                    currCaseSelected.classList.remove("selected");
                    submitting = true;
                    let text = document.createElement("div");
                    text.innerText = "Select an entry and an exit for your level";
                    gridContainer.appendChild(text);
                    button9.setAttribute("disabled", true);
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
