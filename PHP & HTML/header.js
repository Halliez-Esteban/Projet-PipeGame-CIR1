var prevScrollpos = window.pageYOffset;

/* Get the header element and it's position */
var headerDiv = document.querySelector("header");
var headerBottom = headerDiv.offsetTop + headerDiv.offsetHeight;

window.onscroll = function() {
  var currentScrollPos = window.pageYOffset;

  if (prevScrollpos <= currentScrollPos ){
      headerDiv.style.top ="-2.5rem";
  }
  else{  
      headerDiv.style.top = "0";
  }

  prevScrollpos = currentScrollPos;
}