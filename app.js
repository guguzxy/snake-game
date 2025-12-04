document.addEventListener('DOMContentLoaded', () => {
  const gridContainer = document.querySelector('.grid')
  const scoreDisplay = document.querySelector('span')
  const startBtn = document.querySelector('.start')

  const width = 20
  let squares = []
  let currentIndex = 0
  let appleIndex = 0
  let currentSnake = [2, 1, 0]
  let direction = 1
  let score = 0
  let speed = 0.9
  let intervalTime = 0
  let interval = 0

  function createGrid() {
    gridContainer.innerHTML = ''
    squares = []
    for (let i = 0; i < width * width; i++) {
      const square = document.createElement('div')
      gridContainer.appendChild(square)
      squares.push(square)
    }
  }

  function startGame() {
    clearInterval(interval)
    createGrid() 

    score = 0
    scoreDisplay.innerText = score
    direction = 1
    intervalTime = 150 // Velocidade aumentada

    currentSnake = [2, 1, 0]
    randomApple()

    // Reseta todas as classes de 'snake-head' e direções no início
    squares.forEach(square => square.classList.remove('snake', 'snake-head', 'head-up', 'head-down', 'head-left', 'head-right'));

    currentSnake.forEach(index => squares[index].classList.add('snake'))
    
    // Adiciona classe 'snake-head' na primeira parte da cobra (cabeça)
    squares[currentSnake[0]].classList.add('snake-head')
    squares[currentSnake[0]].classList.add('head-right') // Direção inicial
    
    interval = setInterval(moveOutcomes, intervalTime)
  }

  function moveOutcomes() {
    // Primeiro, remove as classes da cabeça antiga ANTES de calcular o próximo movimento
    // Isso garante que apenas um quadrado por vez tenha a classe 'snake-head'
    if (squares[currentSnake[0]]) { // Verifica se currentSnake[0] existe (segurança)
      squares[currentSnake[0]].classList.remove('snake-head', 'head-up', 'head-down', 'head-left', 'head-right');
    }

    if (
      (currentSnake[0] + width >= (width * width) && direction === width) ||
      (currentSnake[0] % width === width - 1 && direction === 1) ||
      (currentSnake[0] % width === 0 && direction === -1) ||
      (currentSnake[0] - width < 0 && direction === -width) ||
      squares[currentSnake[0] + direction].classList.contains('snake')
    ) {
      return clearInterval(interval)
    }

    const tail = currentSnake.pop()
    squares[tail].classList.remove('snake')
    currentSnake.unshift(currentSnake[0] + direction) // Adiciona nova cabeça

    if (squares[currentSnake[0]].classList.contains('apple')) {
      squares[currentSnake[0]].classList.remove('apple')
      squares[tail].classList.add('snake') 
      currentSnake.push(tail) // Cresce a cobra
      randomApple()
      score++
      scoreDisplay.textContent = score
      clearInterval(interval)
      intervalTime = intervalTime * speed
      interval = setInterval(moveOutcomes, intervalTime)
    }
    
    squares[currentSnake[0]].classList.add('snake')

    // Adiciona as classes na nova cabeça depois de todo o movimento
    squares[currentSnake[0]].classList.add('snake-head')
    if (direction === 1) {
      squares[currentSnake[0]].classList.add('head-right')
    } else if (direction === -1) {
      squares[currentSnake[0]].classList.add('head-left')
    } else if (direction === width) {
      squares[currentSnake[0]].classList.add('head-down')
    } else if (direction === -width) {
      squares[currentSnake[0]].classList.add('head-up')
    }
  }

  function randomApple() {
    do {
      appleIndex = Math.floor(Math.random() * squares.length)
    } while (squares[appleIndex].classList.contains('snake'))
    squares[appleIndex].classList.add('apple')
  }

  function control(e) {
    if (e.keyCode === 39) {
      direction = 1
    } else if (e.keyCode === 38) {
      direction = -width
    } else if (e.keyCode === 37) {
      direction = -1
    } else if (e.keyCode === 40) {
      direction = +width
    }
  }

  document.addEventListener('keyup', control)
  startBtn.addEventListener('click', startGame)
})