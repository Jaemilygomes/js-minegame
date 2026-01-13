let time = 500;
let timer = null;
let direction = null;

btn_top.onclick = () => {direction = 38};
btn_left.onclick = () => {direction = 37};
btn_right.onclick = () => {direction = 39};
btn_botton.onclick = () => {direction = 40};
btn_start.onclick = startGame;
btn_end.onclick = endGame;
document.body.onkeydown = function (e) {
  if(e.which >= 37 && e.which <=40){ 
    direction = e.which;
  } else if(e.which == 32){ 
    startGame();
  } else if(e.which == 19){ 
    endGame();
  }
};

function startGame(){
  if(timer != null) endGame();
  Array.from(field.children).forEach(function(p){p.remove();});
  time = 500;
  timer = setInterval(loop, time);
  start(); 
}

function loop() {
  console.log("Loop do jogo rodando..."); 
  requestAnimationFrame(loop);
}

function endGame(){
  clearInterval(timer);
  alert("Game Over");
  timer = null;
  return true;
}

function newPiece(left, top){
    piece = document.createElement("div");
    piece.className = "piece";
    piece.style.left = left+"px";
    piece.style.top = top+"px";
    field.appendChild(piece);  
    return piece;
}

function colision(objA, objB){
  let aLeft = getPosition(objA, "left");
  let aTop = getPosition(objA, "top");
  let bLeft = getPosition(objB, "left");
  let bTop = getPosition(objB, "top");
  
  return (aLeft == bLeft && aTop == bTop)
}

function getPosition(obj, direction){  
  return parseInt(obj.style[direction])
}
window.focus();

document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault(); 
        startGame(context, canvas);
    }
    
    if (e.key === "ArrowLeft") {
        direction = 37; 
    } else if (e.key === "ArrowRight") {
        direction = 39;
    }
});

btn_start.onclick = () => {
    startGame(context, canvas);
};