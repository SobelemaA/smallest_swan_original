const shapes = document.querySelectorAll(".fraction")
console.log("reached");
let hasBeenSelected = false;
let shapeselect;

function highlight(){
  this.classList.add('highlightBorder');

  if(!hasBeenSelected){
    //selectshape
    hasBeenSelected = true;
    shapeselect = this;
    console.log("works");
    if(shapeselect.dataset.framework === "smallest"){
      //check if shape is the smallest
      shapeselect.removeEventListener('click', highlight);
      console.log("works3");
      //score+=20;
      //console.log("Score: " + score);
    }
    else {
      //not smallest shape
      hasBeenSelected=false;
      setTimeout(() => {
        shapeselect.classList.remove('highlightBorder');
      }, 1500);
      console.log("works4");
      //score-=5;
      //console.log("Score: " + score);
    }
  }
}
shapes.forEach(fraction => fraction.addEventListener('click', highlight))
console.log("reached2");
