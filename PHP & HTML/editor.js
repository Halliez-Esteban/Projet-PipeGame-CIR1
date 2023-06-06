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
let buttonCancel = document.getElementById("cancel");

let gridactive = false;
let activeGrid = null;
let gridCleared = true;
let rotationMode = false;
let submitting = false;

let entrySelected = false;
let exitSelected = false;

let cases5 = grid5.children;
let cases7 = grid7.children;
let cases9 = grid9.children;

let selectedTile = null;
let tileCount = 0;

let submittedGrid = null;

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
        submittedGrid = [[0,0,0,0,0],
                        [0,0,0,0,0],
                        [0,0,0,0,0],
                        [0,0,0,0,0],
                        [0,0,0,0,0]];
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
            submittedGrid = null;
        }
        else{
            alert("Clear your grid before closing it");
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
        buttonreds.setAttribute("disabled","true");
        buttonredt.setAttribute("disabled","true");
        buttonrails.setAttribute("disabled","true");
        buttonrailt.setAttribute("disabled","true");
        gridactive = true;
        activeGrid = grid7;
        submittedGrid = [[0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0]];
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
            submittedGrid = null;
        }
        else{
            alert("Clear your grid before closing it");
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
        buttonrails.setAttribute("disabled","true");
        buttonrailt.setAttribute("disabled","true");
        buttonwaters.setAttribute("disabled","true");
        buttonwatert.setAttribute("disabled","true");
        activeGrid = grid9;
        submittedGrid = [[0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0],
                        [0,0,0,0,0,0,0,0,0]] 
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
            submittedGrid = null;
        }
        else{
            alert("Clear your grid before closing it");
        }
    }
});

for(let i = 0; i < cases5.length; i++){
    cases5[i].addEventListener("click", ()=>{
        if(activeGrid === grid5){
            let coordX = Math.trunc(i/5);
            let coordY = i%5;
            if(submitting){
                if(!entrySelected && !exitSelected){
                    if(cases5[i].firstChild.src === "pictures/rail_droit.png"){
                        if(cases5[i].firstChild.classList.contains("rotate1") || cases5[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 4){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 4){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases5[i].firstChild.src === "pcitures/rail_courbe.png"){
                        if(cases5[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 4 && coordX !== 4){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 4 && coordY !== 4){
                                submittedGrid[coordX][coordY] = "C"
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases5[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 4){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 4 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases5[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 4 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 4){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    cases5[i].classList.add("entry");
                    entrySelected = true;
                    cases5[i].setAttribute("disabled");
                    alert("Now choose an exit");
                }
                else if(entrySelected && !exitSelected){
                    if(cases5[i].firstChild.src === "pictures/rail_droit.png"){
                        if(cases5[i].firstChild.classList.contains("rotate1") || cases5[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 4){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 4){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases5[i].firstChild.src === "pcitures/rail_courbe.png"){
                        if(cases5[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 4 && coordX !== 4){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 4 && coordY !== 4){
                                submittedGrid[coordX][coordY] = "C"
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases5[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 4){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 4 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases5[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 4 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 4){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    cases5[i].classList.add("exit");
                    exitSelected = true;
                    buttonsubmit.removeAttribute("disabled");
                    cases5.setAttribute("disabled");
                }
            }
            else if(rotationMode){
                if(cases5[i].children !== null){
                    let image = cases5[i].firstChild;
                    let src = image.src;
                    if(image.classList.contains("rotate1")){
                        image.classList.remove("rotate1");
                        image.classList.add("rotate2");
                        if(src === "pictures/rail_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "I";
                        }
                    }
                    else if(image.classList.contains("rotate2")){
                        image.classList.remove("rotate2");
                        image.classList.add("rotate3");
                        if(src === "pictures/rail_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "J";
                        }
                    }
                    else if(image.classList.contains("rotate3")){
                        image.classList.remove("rotate3");
                        if(src === "pictures/rail_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "G";
                        }
                    }
                    else{
                        image.classList.add("rotate1");
                        if(src === "pictures/rail_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "H";
                        }
                    }
                }
            }
            else if(selectedTile === "rails"){
                let image = document.createElement("img");
                image.src = "pictures/rail_droit.png";
                image.classList.add("img5");
                if(cases5[i].children !== null){
                    while(cases5[i].firstChild){
                        cases5[i].removeChild(cases5[i].firstChild);
                        tileCount--;
                    }
                }
                cases5[i].appendChild(image);
                submittedGrid[coordX][coordY] = "F";
                tileCount++;
                gridCleared = false;
                if(tileCount === 25){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else if(selectedTile === "railt"){
                let image = document.createElement("img");
                image.src = "pictures/rail_courbe.png";
                image.classList.add("img5");
                if(cases5[i].children !== null){
                    while(cases5[i].firstChild){
                        cases5[i].removeChild(cases5[i].firstChild);
                        tileCount--;
                    }
                }
                cases5[i].appendChild(image);
                submittedGrid[coordX][coordY] = "J";
                tileCount++;
                gridCleared = false;
                if(tileCount === 25){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
        }
    });
};

for(let i = 0; i < cases7.length; i++){
    cases7[i].addEventListener("click", ()=>{
        if(activeGrid === grid7){
            let coordX = Math.trunc(i/7);
            let coordY = i%7;
            if(submitting){
                if(!entrySelected && !exitSelected){
                    if(cases7[i].firstChild.src === "pictures/eau_droit.png"){
                        if(cases7[i].firstChild.classList.contains("rotate1") || cases7[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 6){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 6){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases7[i].firstChild.src === "pictures/eau_courbe.png"){
                        if(cases7[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 6 && coordX !== 6){
                                submittedGrid[coordX][coordY] = "B"
                            }
                            else if(coordX === 6 && coordY !== 6){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return
                            }
                        }
                        else if(cases7[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 6){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 6 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases7[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 6 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 6){
                                submittedGrid[coordX][coordY] ="A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return
                            }
                        }
                    }
                    cases7[i].classList.add("entry");
                    entrySelected = true;
                    cases7[i].setAttribute("disabled");
                    alert("Now choose an exit");
                }
                else if(entrySelected && !exitSelected){
                    if(cases7[i].firstChild.src === "pictures/eau_droit.png"){
                        if(cases7[i].firstChild.classList.contains("rotate1") || cases7[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 6){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 6){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases7[i].firstChild.src === "pictures/eau_courbe.png"){
                        if(cases7[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 6 && coordX !== 6){
                                submittedGrid[coordX][coordY] = "B"
                            }
                            else if(coordX === 6 && coordY !== 6){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return
                            }
                        }
                        else if(cases7[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 6){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 6 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases7[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 6 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 6){
                                submittedGrid[coordX][coordY] ="A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return
                            }
                        }
                    }
                    cases7[i].classList.add("exit");
                    exitSelected = true;
                    cases7.setAttribute("disabled");
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else if(rotationMode){
                if(cases7[i].children !== null){
                    let image = cases7[i].firstChild;
                    let src = image.src;
                    if(image.classList.contains("rotate1")){
                        image.classList.remove("rotate1");
                        image.classList.add("rotate2");
                        if(src === "pictures/eau_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "I";
                        }
                    }
                    else if(image.classList.contains("rotate2")){
                        image.classList.remove("rotate2");
                        image.classList.add("rotate3");
                        if(src === "pictures/eau_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "J";
                        }
                    }
                    else if(image.classList.contains("rotate3")){
                        image.classList.remove("rotate3");
                        if(src === "pictures/eau_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "G";
                        }
                    }
                    else{
                        image.classList.add("rotate1");
                        if(src === "pictures/eau_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "H";
                        }
                    }
                }
            }
            else if(selectedTile === "waters"){
                let image = document.createElement("img");
                image.src = "pictures/eau_droit.png";
                image.classList.add("img7");
                if(cases7[i].children !== null){
                    while(cases7[i].firstChild){
                        cases7[i].removeChild(cases7[i].firstChild);
                        tileCount--;
                    }
                }
                cases7[i].appendChild(image);
                submittedGrid[coordX][coordY] = "F";
                tileCount++;
                gridCleared = false;
                if(tileCount === 49){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else if(selectedTile === "watert"){
                let image = document.createElement("img");
                image.src = "pictures/eau_courbe.png";
                image.classList.add("img7");
                if(cases7[i].children !== null){
                    while(cases7[i].firstChild){
                        cases7[i].removeChild(cases7[i].firstChild);
                        tileCount--;
                    }
                }
                cases7[i].appendChild(image);
                submittedGrid[coordX][coordY] = "G";
                tileCount++;
                gridCleared = false;
                if(tileCount === 49){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
        }
    });
};

for(let i = 0; i < cases9.length; i++){
    cases9[i].addEventListener("click", ()=>{
        if(activeGrid === grid9){
            let coordX = Math.trunc(i/9);
            let coordY = i%9;
            if(submitting){
                if(!entrySelected && !exitSelected){
                    if(cases9[i].firstChild.src === "pictures/redstone_droit.png"){
                        if(cases9[i].firstChild.classList.contains("rotate1") || cases9[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 8){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 8){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases9[i].firstChild.src === "pictures/redstone_courbe.png"){
                        if(cases9[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 8 && coordX !== 8){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 8 && coordY !== 8){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases9[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 8){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 8 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases9[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 8 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 8){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This entry isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    cases9[i].classList.add("entry");
                    cases9[i].setAttribute("disabled");
                    entrySelected = true;
                    alert("Now choose an exit");
                }
                else if(entrySelected && !exitSelected){
                    if(cases9[i].firstChild.src === "pictures/redstone_droit.png"){
                        if(cases9[i].firstChild.classList.contains("rotate1") || cases9[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordY === 8){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordX === 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else if(coordX === 8){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    else if(cases9[i].firstChild.src === "pictures/redstone_courbe.png"){
                        if(cases9[i].firstChild.classList.contains("rotate1")){
                            if(coordY === 8 && coordX !== 8){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 8 && coordY !== 8){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases9[i].firstChild.classList.contains("rotate2")){
                            if(coordY === 0 && coordX !== 8){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 8 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "C";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else if(cases9[i].firstChild.classList.contains("rotate3")){
                            if(coordY === 0 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "D";
                            }
                            else if(coordX === 0 && coordY !== 0){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                        else{
                            if(coordY === 8 && coordX !== 0){
                                submittedGrid[coordX][coordY] = "B";
                            }
                            else if(coordX === 0 && coordY !== 8){
                                submittedGrid[coordX][coordY] = "A";
                            }
                            else{
                                alert("This exit isn't valid, please choose another one");
                                return;
                            }
                        }
                    }
                    cases9[i].classList.add("exit");
                    cases9.setAttribute("disabled");
                    exitSelected = true;
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            if(rotationMode){
                if(cases9[i].children !== null){
                    let image = cases9[i].firstChild;
                    let src = image.src;
                    if(image.classList.contains("rotate1")){
                        image.classList.remove("rotate1");
                        image.classList.add("rotate2");
                        if(src === "pictures/redstone_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "I";
                        }
                    }
                    else if(image.classList.contains("rotate2")){
                        image.classList.remove("rotate2");
                        image.classList.add("rotate3");
                        if(src === "pictures/redstone_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "J";
                        }
                    }
                    else if(image.classList.contains("rotate3")){
                        image.classList.remove("rotate3");
                        if(src === "pictures/redstone_droit.png"){
                            submittedGrid[coordX][coordY] = "F";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "G";
                        }
                    }
                    else{
                        image.classList.add("rotate1");
                        if(src === "pictures/redstone_droit.png"){
                            submittedGrid[coordX][coordY] = "E";
                        }
                        else{
                            submittedGrid[coordX][coordY] = "H";
                        }
                    }
                }
            }
            else if(selectedTile === "reds"){
                let image = document.createElement("img");
                image.src = "pictures/redstone_droit.png";
                image.classList.add("img9");
                if(cases9[i].children !== null){
                    while(cases9[i].firstChild){
                        cases9[i].removeChild(cases9[i].firstChild);
                        tileCount--;
                    }
                }
                cases9[i].appendChild(image);
                submittedGrid[coordX][coordY] = "F";
                tileCount++;
                gridCleared = false;
                if(tileCount === 81){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
            else if(selectedTile === "redt"){
                let image = document.createElement("img");
                image.src = "pictures/redstone_courbe.png";
                image.classList.add("img9");
                if(cases9[i].children !== null){
                    while(cases9[i].firstChild){
                        cases9[i].removeChild(cases9[i].firstChild);
                        tileCount--;
                    }
                }
                cases9[i].appendChild(image);
                submittedGrid[coordX][coordY] = "G";
                tileCount++;
                gridCleared = false;
                if(tileCount === 81){
                    buttonsubmit.removeAttribute("disabled");
                }
            }
        }
    });
}

buttonrails.addEventListener("click", ()=>{
    if(selectedTile === "railt"){
        buttonrailt.classList.remove("selected");
    }
    selectedTile = "rails";
    buttonrails.classList.add("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonrailt.addEventListener("click", () => {
    if(selectedTile === "rails"){
        buttonrails.classList.remove("selected");
    }
    selectedTile = "railt";
    buttonrailt.classList.add("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonreds.addEventListener("click", ()=>{
    if(selectedTile === "redt"){
        buttonredt.classList.remove("selected");
    }
    selectedTile = "reds";
    buttonreds.classList.remove("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonredt.addEventListener("click", ()=>{
    if(selectedTile === "reds"){
        buttonreds.classList.remove("selected");
    }
    selectedTile = "redt";
    buttonredt.classList.remove("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonwaters.addEventListener("click", ()=>{
    if(selectedTile === "watert"){
        buttonwatert.classList.remove("selected");
    }
    selectedTile = "waters";
    buttonwaters.classList.add("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonwatert.addEventListener("click", ()=>{
    if(selectedTile === "waters"){
        buttonwaters.classList.remove("selected");
    }
    selectedTile = "watert";
    buttonwatert.classList.add("selected");
    buttonCancel.removeAttribute("disabled");
});

buttonrotate.addEventListener("click", ()=>{
    if(gridactive){
        if(!rotationMode){
            rotationMode = true;
            buttonrotate.innerHTML = "Change to 'Placing'";
            if(selectedTile !== null){
                buttonCancel.setAttribute("disabled", "true");
            }
            if(activeGrid === grid5){
                buttonrails.setAttribute("disabled","true");
                buttonrailt.setAttribute("disabled","true");
                buttonrails.classList.remove("selected");
                buttonrailt.classList.remove("selected");
            }
            else if(activeGrid === grid7){
                buttonwaters.setAttribute("disabled","true");
                buttonwatert.setAttribute("disabled","true");
                buttonwaters.classList.remove("selected");
                buttonwatert.classList.remove("selected");
            }
            else{
                buttonreds.setAttribute("disabled","true");
                buttonredt.setAttribute("disabled","true");
                buttonreds.classList.remove("selected");
                buttonredt.classList.remove("selected");
            }
        }
        else{
            rotationMode = false;
            buttonrotate.innerHTML = "Change to 'Rotating' ";
            if(selectedTile !== null){
                buttonCancel.removeAttribute("disabled");
            }
            if(activeGrid === grid5){
                buttonrails.removeAttribute("disabled");
                buttonrailt.removeAttribute("disabled");
                if(selectedTile === "rails"){
                    buttonrails.classList.add("selected");
                }
                else if(selectedTile === "railt"){
                    buttonrailt.classList.add("selected");
                }
            }
            else if(activeGrid === grid7){
                buttonwaters.removeAttribute("disabled");
                buttonwatert.removeAttribute("disabled");
                if(selectedTile === "waters"){
                    buttonwaters.classList.add("selected");
                }
                else if(selectedTile === "watert"){
                    buttonwatert.classList.add("selected");
                }
            }
            else{
                buttonreds.removeAttribute("disabled");
                buttonredt.removeAttribute("disabled");
                if(selectedTile === "reds"){
                    buttonreds.classList.add("selected");
                }
                else if(selectedTile === "redt"){
                    buttonredt.classList.add("selected");
                }
            }
        }
    }
});

buttonclear.addEventListener("click", ()=>{
    if(gridactive){
        if(activeGrid === grid5){
            for(let i = 0; i<cases5.length; i++){
                if(cases5[i].children !== null){
                    while(cases5[i].firstChild){
                        cases5[i].removeChild(cases5[i].firstChild);
                    }
                }
            }
            if(tileCount === 25){
                buttonsubmit.setAttribute("disabled", "true");
            }
        }
        else if(activeGrid === grid7){
            for(let i = 0; i<cases7.length; i++){
                if(cases7[i].children !== null){
                    while(cases7[i].firstChild){
                        cases7[i].removeChild(cases7[i].firstChild);
                    }
                }
            }
            if(tileCount === 49){
                buttonsubmit.setAttribute("disabled", "true");
            }
        }
        else{
            for(let i = 0; i<cases9.length; i++){
                if(cases9[i].children !== null){
                    while(cases9[i].firstChild){
                        cases9[i].removeChild(cases9[i].firstChild);
                    }
                }
            }
            if(tileCount === 81){
                buttonsubmit.setAttribute("disabled", "true");
            }
        }
        gridCleared = true;
        tileCount = 0;
    }
});

buttonCancel.addEventListener("click", ()=>{
    if(selectedTile !== null){
        if(selectedTile === "rails"){
            buttonrails.classList.remove("selected");
        }
        else if(selectedTile === "railt"){
            buttonrailt.classList.remove("selected");
        }
        else if(selectedTile === "waters"){
            buttonwaters.classList.remove("selected");
        }
        else if(selectedTile === "watert"){
            buttonwatert.classList.remove("selected");
        }
        else if(selectedTile === "reds"){
            buttonreds.classList.remove("selected");
        }
        else{
            buttonredt.classList.remove("selected");
        }
        selectedTile = null;
        buttonCancel.setAttribute("disabled", "true");
    }
})

buttonsubmit.addEventListener("click", ()=>{
    if(!submitting){
        submitting = true;
        buttonCancel.setAttribute("disabled", "true");
        buttonclear.setAttribute("disabled", "true");
        buttonrotate.setAttribute("disabled", "true");
        if(activeGrid === grid5){
            button5.setAttribute("disabled", "true");
            buttonrails.classList.remove("selected");
            buttonrailt.classList.remove("selected");
            buttonrails.setAttribute("disabled", "true");
            buttonrailt.setAttribute("disabled", "true");
            alert("Choose an entry for your level");
            buttonsubmit.setAttribute("disabled", "true");
        }
        else if(activeGrid === grid7){
            button7.setAttribute("disabled", "true");
            buttonwaters.classList.remove("selected");
            buttonwatert.classList.remove("selected");
            buttonwaters.setAttribute("disabled", "true");
            buttonwatert.setAttribute("disabled", "true");
            alert("Choose an entry for your level");
            buttonsubmit.setAttribute("disabled", "true");
        }
        else if(activeGrid === grid9){
            button9.setAttribute("disabled", "true");
            buttonreds.classList.remove("selected");
            buttonredt.classList.remove("selected");
            buttonreds.setAttribute("disabled", "true");
            buttonredt.setAttribute("disabled", "true");
            alert("Choose an entry for your level");
            buttonsubmit.setAttribute("disabled", "true");
        }
    }
    else{
        alert("Your level will be submitted soon");
    }
})