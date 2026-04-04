export function calculateRotation(currentDice, face) {

let targetX = 0;
let targetY = 0;
let targetZ = 0;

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
    return { targetX, targetY, targetZ};
}