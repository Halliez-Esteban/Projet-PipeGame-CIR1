let grid = document.getElementById("demogrid");

let cases = grid.children;

let verifDemo = document.getElementById("demoverif");
let showRot = document.getElementById("nbrota");
let chrono = document.getElementById("timer");

let rotAmount = 0;

var timer; // variable pour stocker l'ID de l'intervalle
function startTimer() {
    var startTime = Date.now(); // temps de départ en millisecondes
    timer = setInterval(function() {
        var currentTime = Date.now(); // temps actuel en millisecondes
        var elapsedTime = currentTime - startTime; // temps écoulé en millisecondes
        // Conversion du temps en heures, minutes, secondes et millisecondes
        var hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        var minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
        var milliseconds = elapsedTime % 1000;
        // Affichage du temps sur la page
        chrono.textContent = hours + ":" + minutes + ":" + seconds + ":" + milliseconds;
    }, 10); // Mettre à jour l'affichage toutes les 10 millisecondes
}

function stopTimer() {
    clearInterval(timer); // Arrêter l'intervalle
}

for(let i = 0; i<cases.length; i++){
    cases[i].addEventListener("click", ()=>{
        if(cases[i].children !== null){
            if(rotAmount === 0){
                startTimer();
            }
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
    stopTimer();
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
                                                                        startTimer();
                                                                    }
                                                                }
                                                                else{
                                                                    alert("Something isn't right, try again");
                                                                    startTimer();
                                                                }
                                                            }
                                                            else{
                                                                alert("Something isn't right, try again");
                                                                startTimer();
                                                            }
                                                        }
                                                        else{
                                                            alert("Something isn't right, try again");
                                                            startTimer();
                                                        }
                                                    }
                                                    else{
                                                        alert("Something isn't right, try again");
                                                        startTimer();
                                                    }
                                                }
                                                else{
                                                    alert("Something isn't right, try again");
                                                    startTimer();
                                                }
                                            }
                                            else{
                                                alert("Something isn't right, try again");
                                                startTimer();
                                            }
                                        }
                                        else{
                                            alert("Something isn't right, try again");
                                            startTimer();
                                        }
                                    }
                                    else{
                                        alert("Something isn't right, try again");
                                        startTimer();
                                    }
                                }
                                else{
                                    alert("Something isn't right, try again");
                                    startTimer();
                                }
                            }
                            else{
                                alert("Something isn't right, try again");
                                startTimer();
                            }
                        }
                        else{
                            alert("Something isn't right, try again");
                            startTimer();
                        }
                    }
                    else{
                        alert("Something isn't right, try again");
                        startTimer();
                    }
                }
                else{
                    alert("Something isn't right, try again");
                    startTimer();
                }
            }
            else{
                alert("Something isn't right, try again");
                startTimer();
            }
        }
        else{
            alert("Something isn't right, try again");
            startTimer();
        }
    }
    else{
        alert("Something isn't right, try again");
        startTimer();
    }
});