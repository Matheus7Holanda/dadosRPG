import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js'

let cube;
let currentDice = 'd6'; 

const sides = 10;
const radius = 1;
const vertices = [];

vertices.push(0, 0, radius);
vertices.push(0,0, -radius);

for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides;
    const zOffset = 0.2 * (i % 2 ? 1 : -1);
    
    vertices.push(
        Math.cos(angle) * radius, 
        Math.sin(angle) * radius, 
        zOffset * radius
    );
}

const faces = [
    // Lado de cima (conectando ao vértice 0)
    0, 2, 3,  0, 3, 4,  0, 4, 5,  0, 5, 6,  0, 6, 7,
    0, 7, 8,  0, 8, 9,  0, 9, 10, 0, 10, 11, 0, 11, 2,
    // Lado de baixo (conectando ao vértice 1)
    1, 3, 2,  1, 4, 3,  1, 5, 4,  1, 6, 5,  1, 7, 6,
    1, 8, 7,  1, 9, 8,  1, 10, 9, 1, 11, 10, 1, 2, 11
];

export function createDice(type, scene) {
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

    scene.add(cube);
    return cube;
}

export function getCurrentDice() {
    return currentDice;
}

export function getCube() {
    return cube;
}

export function rollDice() {
    let max = {
        d4: 4,
        d6: 6,
        d8: 8,
        d10: 10,
        d20: 20
    }[currentDice];
    
    return Math.floor(Math.random() * max) + 1;
}

