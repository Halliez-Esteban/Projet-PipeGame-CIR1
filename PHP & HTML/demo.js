let grid = document.getElementById("demogrid");

let cases = grid.children;

let verifDemo = document.getElementById("demoverif");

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
        }
    })
}

verifDemo.addEventListener("click", ()=>{
    if(cases[0].classList.contains("rotate1")){
        if(cases[5].classList.contains("rotate3")){
            if(cases[6].classList.contains("rotate1") || cases[6].classList.contains("rotate3")){
                if(cases[7].classList.contains("rotate1") || cases[7].classList.contains("rotate3")){
                    if(cases[8].classList.contains("rotate1")){
                        if(!cases[13].classList.contains("rotate1") && !cases[13].classList.contains("rotate3")){
                            if(cases[18].classList.contains("rotate2")){
                                if(cases[17].classList.contains("rotate3")){
                                    if(cases[12].classList.contains("rotate1")){
                                        if(cases[11].classList.contains("rotate1") || cases[11].classList.contains("rotate3")){
                                            if(!cases[10].classList.contains("rotate1") && !cases[10].classList.contains("rotate2") && !cases[10].classList.contains("rotate3")){
                                                if(!cases[15].classList.contains("rotate1") && !cases[15].classList.contains("rotate3")){
                                                    if(cases[20].classList.contains("rotate3")){
                                                        if(cases[21].classList.contains("rotate1") || cases[21].classList.contains("rotate3")){
                                                            if(cases[22].classList.contains("rotate1") || cases[22].classList.contains("rotate3")){
                                                                if(cases[23].classList.contains("rotate1") || cases[23].classList.contains("rotate3")){
                                                                    if(cases[24].classList.contains("rotate1") || cases[24].classList.contains("rotate3")){
                                                                        alert("Congrats, you completed the level !");
                                                                    }
                                                                    alert("Something isn't right, try again");
                                                                }
                                                                alert("Something isn't right, try again");
                                                            }
                                                            alert("Something isn't right, try again");
                                                        }
                                                        alert("Something isn't right, try again");
                                                    }
                                                    alert("Something isn't right, try again");
                                                }
                                                alert("Something isn't right, try again");
                                            }
                                            alert("Something isn't right, try again");
                                        }
                                        alert("Something isn't right, try again");
                                    }
                                    alert("Something isn't right, try again");
                                }
                                alert("Something isn't right, try again");
                            }
                            alert("Something isn't right, try again");
                        }
                        alert("Something isn't right, try again");
                    }
                    alert("Something isn't right, try again");
                }
                alert("Something isn't right, try again");
            }
            alert("Something isn't right, try again");
        }
        alert("Something isn't right, try again");
    }
    else{
        alert("Something isn't right, try again");
    }
});