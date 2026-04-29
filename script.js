document.addEventListener('keydown', logKey);
let step=10;

function logKey(e) {
  const dragon = document.querySelector('img');
  if(e.code==='ArrowRight'){
  step = step + 10;  
  dragon.src="dragon.png";
    dragon.style.transform = 'translateX('+step+'px)';
  

  } else  if(e.code==='ArrowLeft'){
  step = step - 10;
  dragon.src="dragonl.png";
  dragon.style.transform = 'translateX('+step+'px)';

  }
}