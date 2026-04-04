
//Primeiras configurações, criações de váriaveis
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { connectMQTT, sendResult } from './mqtt.js';
import {createDice, rollDice, getCurrentDice} from './dice.js';
import { calculateRotation } from './rotation.js';
import { updateHistory, clearHistory } from './history.js';
import { createScene } from './scene.js';

const {scene, camera, renderer} = createScene();

const button = document.getElementById('button');
const clearButton = document.getElementById('clearButton');
const diceType = document.getElementById('diceType');


let cube = createDice('d6', scene);

connectMQTT(() => {
    rolling = true;
    document.getElementById('result').style.opacity = 0;

    setTimeout(() => {
        rolling = false;
        stopDice();
    }, 1000);
});

let rolling = false;
let targetX = 0
let targetY = 0
let targetZ = 0


// Função para sortear o número do dado e mostrar a face correspondente 
function stopDice() {
    const currentDice = getCurrentDice();
    const face = rollDice();
    const result = document.getElementById('result');

    result.textContent = face;
    result.style.opacity = 1;


    const rotation = calculateRotation(currentDice, face);

    targetX = rotation.targetX;
    targetY = rotation.targetY;
    targetZ = rotation.targetZ;

    
    sendResult(face);
    updateHistory(currentDice, face);


}

// Botão para iniciar a rolagem do dado
button.addEventListener('click', () => {
    rolling = true

    document.getElementById('result').style.opacity= 0
    setTimeout(() => {
        rolling = false
        stopDice()
    }, 1000);
});


clearButton.addEventListener('click', clearHistory);


// Configurações iniciais da cena, cor do fundo, câmera e renderizador





diceType.addEventListener('change', (e) => {
    cube = createDice(e.target.value, scene);
});

//Criação do cubo e adicionando luz direcional para iluminar a cena


// Função de animação para renderizar a cena e atualizar a rotação do cubo
function animate() {
    requestAnimationFrame(animate)

    if (rolling) {
        cube.rotation.x += 0.25
        cube.rotation.y += 0.25
    }

    else {
        cube.rotation.x += (targetX - cube.rotation.x) * 0.1
        cube.rotation.y += (targetY - cube.rotation.y) * 0.1
        cube.rotation.z += (targetZ - cube.rotation.z) * 0.1
    }
    renderer.render(scene, camera)


}

animate();


console.log(cube);
console.log(THREE);
getCurrentDice();