let grid = document.getElementById("demogrid");

let cases = grid.children;

let buttonrotate = document.getElementById("rotate");

let currCaseSelected = null, prevCaseSelected = null;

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

for(let i = 0; i<cases.length;i++){
    cases[i].addEventListener("click", ()=>{
        if(currCaseSelected === cases[i]){
            currCaseSelected.classList.remove("selected");
            currCaseSelected = null;
            prevCaseSelected = currCaseSelected;
        }
        else{
            currCaseSelected = cases[i];
            if(prevCaseSelected !== null){
                prevCaseSelected.classList.remove("selected");
            }
            currCaseSelected.classList.add("selected");
            prevCaseSelected = currCaseSelected;
        }
    })
}