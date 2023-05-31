let grid = document.getElementById("demogrid");

let cases = grid.children;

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