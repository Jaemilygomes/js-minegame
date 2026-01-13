nome_jogo.innerText = "Corrida";

let gameInterval = null;
let animationFrameId = null;
const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");

btn_start.onclick = () => {
    startGame(context, canvas);
};

function startGame(context, canvas) {
    if (gameInterval) clearInterval(gameInterval);
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    
    const player = { x: 140, y: 320, size: 25 };
    let obstacles = [];
    let gameOver = false;
    let pointsCount = 0;
    let speed = 5;
    
    document.getElementById("points").innerText = "0";

    gameInterval = setInterval(() => {
        if (gameOver) return;
        const lane = Math.floor(Math.random() * 3);
        obstacles.push({ 
            x: 60 + lane * 80, 
            y: -80, 
            size: 25, 
            counted: false 
        });
    }, 1500);

    
    
    function loop() {
        if (gameOver) return;

        context.clearRect(0, 0, canvas.width, canvas.height);

        if (direction === 37 && player.x > 60) { player.x -= 80; direction = null; }
        if (direction === 39 && player.x < 220) { player.x += 80; direction = null; }

        drawCar(context, player.x, player.y, "red");

        for (let i = obstacles.length - 1; i >= 0; i--) {
            const obs = obstacles[i];
            obs.y += speed;
            drawCar(context, obs.x, obs.y, "blue");

            const carWidth = obs.size * 3;
            const carHeight = obs.size * 3;

            if (
                player.x < obs.x + carWidth &&
                player.x + carWidth > obs.x &&
                player.y < obs.y + carHeight &&
                player.y + carHeight > obs.y
            ) {
                gameOver = true;
                clearInterval(gameInterval);
                alert("Game Over! Pontos: " + pointsCount);
                return; 
            }

            if (obs.y > canvas.height && !obs.counted) {
                pointsCount += 1;
                document.getElementById("points").innerText = pointsCount;
                obs.counted = true;
                if (pointsCount % 5 === 0) speed += 0.5;
            }

            if (obs.y > canvas.height + 100) {
                obstacles.splice(i, 1);
            }
        }

        animationFrameId = requestAnimationFrame(loop);
    }

    loop();
}

function drawCar(context, x, y, color) {
    const s = 25; 
    context.fillStyle = "black";
    context.fillRect(x, y + s, s, s);         
    context.fillRect(x + s * 2, y + s, s, s); 
    context.fillRect(x, y + s * 2, s, s);     
    context.fillRect(x + s * 2, y + s * 2, s, s); 

    context.fillStyle = color;
    context.fillRect(x + s, y + s, s, s ); 

    context.fillStyle = "yellow";
    context.fillRect(x + s, y, s, s);
}