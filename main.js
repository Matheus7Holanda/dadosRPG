
//Primeiras configurações, criações de váriaveis
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js'

const scene = new THREE.Scene();
const client = mqtt.connect('wss://broker.hivemq.com:8884/mqtt');
let history = [];
let totalSum = 0;

client.on('connect', () => {
    console.log('Conectado ao broker MQTT');

    client.subscribe('dado/roll', (err) => {
        if (!err) {
            console.log('Inscrito no tópico dado/roll');
        }
    });
});

client.on('message', (topic, message) => {
    const msg = message.toString();

    if (topic === 'dado/roll') {
        if (msg === 'rolar') {
            rolling = true;

            document.getElementById('result').style.opacity = 0;

            setTimeout(() => {
                rolling = false;
                stopDice();
            }, 1000);
        }
    }
});


let rolling = false;
let targetX = 0
let targetY = 0
let targetZ = 0
let currentDice = 'd6'

const button = document.getElementById('button');

let cube;
// Função para sortear o número do dado e mostrar a face correspondente 
function stopDice() {

    let max;
    if (currentDice === 'd4') max = 4;
    else if (currentDice === 'd6') max = 6;
    else if (currentDice === 'd8') max = 8;
    else if (currentDice === 'd10') max = 10;
    else if (currentDice === 'd20') max = 20;

    const face = Math.floor(Math.random() * max) + 1;
    const result = document.getElementById('result');
    result.textContent = `${face}`;
    result.style.opacity = 1;

    totalSum += face;
    document.getElementById('sum').textContent = totalSum;
    // Reseta targets para evitar lixo de rotações anteriores
    targetX = 0;
    targetY = 0;
    targetZ = 0;

    if (currentDice === 'd4') {
        // O d4 rotaciona em torno do centro de massa
        const angleY = (face - 1) * (Math.PI * 2 / 3);
        targetX = 0.55; // Inclinação para frente para mostrar a face
        targetY = angleY;
    }

    if (currentDice === 'd6') {
        switch(face) {
            case 1: targetX = 0; targetY = 0; break;
            case 2: targetX = 0; targetY = Math.PI; break;
            case 3: targetX = 0; targetY = Math.PI / 2; break;
            case 4: targetX = 0; targetY = -Math.PI / 2; break;
            case 5: targetX = -Math.PI / 2; targetY = 0; break;
            case 6: targetX = Math.PI / 2; targetY = 0; break;
        }
    }

    if (currentDice === 'd8') {
        // Octaedro: faces inclinadas
        const angleY = (face > 4 ? face - 4 : face) * (Math.PI / 2);
        targetX = face <= 4 ? 0.62 : -0.62; 
        targetY = angleY + (Math.PI / 4);
    }

    if (currentDice === 'd10') {
        // Baseado na sua geometria customizada de 10 lados
        const angleStep = (Math.PI * 2) / 5; // 5 faces em cima, 5 embaixo
        targetY = Math.floor((face - 1) / 2) * angleStep;
        targetX = (face % 2 === 0) ? 0.75 : -0.75;
    }

    
    if (currentDice === 'd20') {
        // Aproximação para Icosaedro
        const phi = 1.26; // Ângulo de inclinação das faces
        if (face <= 5) {
            targetX = phi;
            targetY = (face - 1) * (Math.PI * 2 / 5);
        } else if (face <= 15) {
            targetX = (face % 2 === 0) ? 0.2 : -0.2;
            targetY = face * (Math.PI * 2 / 10);
        } else {
            targetX = -phi;
            targetY = (face - 16) * (Math.PI * 2 / 5);
        }
    }

    client.publish('dado/resultado', face.toString());
    history.unshift({
        dado: currentDice,
        valor: face,
        hora: new Date().toLocaleTimeString()
    });

    if (history.length >12 ) {
        history.pop();
    }

    const historyDiv = document.getElementById('history');

    historyDiv.innerHTML = history.map(item => `<p>${item.hora} - ${item.dado}: ${item.valor}</p>`).join('');
}

// Botão para iniciar a rolagem do dado
button.addEventListener('click', () => {
    rolling = true

    document.getElementById('result').style.opacity= 0
    setTimeout(() => {
        rolling = false
        stopDice()
    }, 1000)
})

const clearButton = document.getElementById('clearButton');

clearButton.addEventListener('click', () => {
    history = [];
    totalSum = 0;

    document.getElementById('history').innerHTML = '';
    document.getElementById('sum').textContent = '0';
});


// Configurações iniciais da cena, cor do fundo, câmera e renderizador
scene.background = new THREE.Color(0xEBE5CE);


const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById('container').appendChild(renderer.domElement);

//criação do D10 

const sides = 10;
const radius = 1;
const vertices = [];

// 1. Adicionar os polos (topo e baixo)
// Ajustamos para o raio para manter a escala consistente
vertices.push(0, 0, radius);  // Índice 0
vertices.push(0, 0, -radius); // Índice 1

// 2. Gerar vértices da "cintura" do dado
for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides;
    // O 0.105 cria o efeito de "zigue-zague" nos d10 reais
    const zOffset = 0.2 * (i % 2 ? 1 : -1); 
    
    vertices.push(
        Math.cos(angle) * radius, 
        Math.sin(angle) * radius, 
        zOffset * radius
    );
}

// 3. Definir as faces (índices dos vértices)
const faces = [
    // Lado de cima (conectando ao vértice 0)
    0, 2, 3,  0, 3, 4,  0, 4, 5,  0, 5, 6,  0, 6, 7,
    0, 7, 8,  0, 8, 9,  0, 9, 10, 0, 10, 11, 0, 11, 2,
    // Lado de baixo (conectando ao vértice 1)
    1, 3, 2,  1, 4, 3,  1, 5, 4,  1, 6, 5,  1, 7, 6,
    1, 8, 7,  1, 9, 8,  1, 10, 9, 1, 11, 10, 1, 2, 11
];

function createDice(type) {
    currentDice = type

    if (cube) {
        scene.remove(cube)
    } 
    let geometry 

    if (type === 'd6') {
        geometry = new THREE.BoxGeometry(1, 1, 1);
        cube = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color: '#b30f0f', vertexColors: false}));
    }
    if (type === 'd4') {
        geometry = new THREE.TetrahedronGeometry(1);
        cube = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#b30f0f', vertexColors: false }));

        cube.rotation.set(
        Math.PI * 0.5 + Math.atan(1 / Math.sqrt(2)),  // ≈ 2.186 rad no X
        0,
        Math.PI / 4   // ou 0, teste valores
    );
    }
    if (type === 'd8') {
        geometry = new THREE.OctahedronGeometry(1)
        cube = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#b30f0f' }));
    }

    if (type === 'd10') {
        geometry = new THREE.PolyhedronGeometry(vertices, faces, radius, 0);
        cube = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#b30f0f' }));
    }
    if (type === 'd20') {
        geometry = new THREE.IcosahedronGeometry(1);
        cube = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#b30f0f' }));
    }

    scene.add(cube)
}

createDice('d6')

const diceType = document.getElementById('diceType');

diceType.addEventListener('change', (e) => {
    createDice(e.target.value)
});

//Criação do cubo e adicionando luz direcional para iluminar a cena

const light = new THREE.DirectionalLight();

light.position.set(2, 2, 5);
scene.add(light);

camera.position.z = 3;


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


console.log(THREE);
console.log(currentDice,cube);