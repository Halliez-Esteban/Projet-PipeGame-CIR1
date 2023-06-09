let grid = document.getElementById("demogrid");

let cases = grid.children;

let verifDemo = document.getElementById("demoverif");
let showRot = document.getElementById("nbrota");

let rotAmount = 0;

for(let i = 0; i<cases.length; i++){
    cases[i].addEventListener("click", ()=>{
        if(cases[i].children !== null){
            let image = cases[i].firstChild;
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
            rotAmount++;
            showRot.innerHTML = rotAmount;
        }
    })
}

verifDemo.addEventListener("click", ()=>{
    if(cases[0].firstChild.classList.contains("rotate1")){
        if(cases[5].firstChild.classList.contains("rotate3")){
            if(cases[6].firstChild.classList.contains("rotate1") || cases[6].firstChild.classList.contains("rotate3")){
                if(cases[7].firstChild.classList.contains("rotate1") || cases[7].firstChild.classList.contains("rotate3")){
                    if(cases[8].firstChild.classList.contains("rotate1")){
                        if(!cases[13].firstChild.classList.contains("rotate1") && !cases[13].firstChild.classList.contains("rotate3")){
                            if(cases[18].firstChild.classList.contains("rotate2")){
                                if(cases[17].firstChild.classList.contains("rotate3")){
                                    if(cases[12].firstChild.classList.contains("rotate1")){
                                        if(cases[11].firstChild.classList.contains("rotate1") || cases[11].firstChild.classList.contains("rotate3")){
                                            if(!cases[10].firstChild.classList.contains("rotate1") && !cases[10].firstChild.classList.contains("rotate2") && !cases[10].firstChild.classList.contains("rotate3")){
                                                if(!cases[15].firstChild.classList.contains("rotate1") && !cases[15].firstChild.classList.contains("rotate3")){
                                                    if(cases[20].firstChild.classList.contains("rotate3")){
                                                        if(cases[21].firstChild.classList.contains("rotate1") || cases[21].firstChild.classList.contains("rotate3")){
                                                            if(cases[22].firstChild.classList.contains("rotate1") || cases[22].firstChild.classList.contains("rotate3")){
                                                                if(cases[23].firstChild.classList.contains("rotate1") || cases[23].firstChild.classList.contains("rotate3")){
                                                                    if(cases[24].firstChild.classList.contains("rotate1") || cases[24].firstChild.classList.contains("rotate3")){
                                                                        alert("Congrats, you completed the level !");
                                                                    }
                                                                    else{
                                                                        alert("Something isn't right, try again");
                                                                    }
                                                                }
                                                                else{
                                                                    alert("Something isn't right, try again");
                                                                }
                                                            }
                                                            else{
                                                                alert("Something isn't right, try again");
                                                            }
                                                        }
                                                        else{
                                                            alert("Something isn't right, try again");
                                                        }
                                                    }
                                                    else{
                                                        alert("Something isn't right, try again");
                                                    }
                                                }
                                                else{
                                                    alert("Something isn't right, try again");
                                                }
                                            }
                                            else{
                                                alert("Something isn't right, try again");
                                            }
                                        }
                                        else{
                                            alert("Something isn't right, try again");
                                        }
                                    }
                                    else{
                                        alert("Something isn't right, try again");
                                    }
                                }
                                else{
                                    alert("Something isn't right, try again");
                                }
                            }
                            else{
                                alert("Something isn't right, try again");
                            }
                        }
                        else{
                            alert("Something isn't right, try again");
                        }
                    }
                    else{
                        alert("Something isn't right, try again");
                    }
                }
                else{
                    alert("Something isn't right, try again");
                }
            }
            else{
                alert("Something isn't right, try again");
            }
        }
        else{
            alert("Something isn't right, try again");
        }
    }
    else{
        alert("Something isn't right, try again");
    }
});