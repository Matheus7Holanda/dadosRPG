import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function createScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xEBE5CE);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    document.getElementById('container').appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight();
    light.position.set(2, 2, 5);
    scene.add(light);

    camera.position.z = 3;

    return {scene, camera, renderer};
}