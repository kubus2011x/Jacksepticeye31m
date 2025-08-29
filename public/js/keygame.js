const startButton = document.getElementById('startKeyGame');
const gameArea = document.getElementById('gameArea');
const cake = document.getElementById('cake');

startButton.addEventListener('click', () => {
    startButton.style.display = 'none';
    gameArea.innerHTML = '<p>Press the spacebar as fast as you can to unlock the cake!</p><p>10 presses to go!</p>';
    let count = 0;

    function keyHandler(e){
        if(e.code === 'Space'){
            count++;
            gameArea.querySelector('p:last-child').textContent = `${10 - count} presses to go!`;
            if(count >= 10){
                document.removeEventListener('keydown', keyHandler);
                gameArea.style.display = 'none';
                cake.style.display = 'block';
            }
        }
    }

    document.addEventListener('keydown', keyHandler);
});
