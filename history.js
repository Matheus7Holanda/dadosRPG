let history = [];
let totalSum = 0;

export function updateHistory(currentDice, face) {
    totalSum += face;


    document.getElementById('sum').textContent = totalSum;


    history.unshift({
        dado: currentDice,
        valor: face,
        hora: new Date().toLocaleTimeString()
    });

    if (history.length >12 ) {
        history.pop();
    }

    document.getElementById('history').innerHTML = history.map(item => `<p>${item.hora} - ${item.dado}: ${item.valor}</p>`).join('');}


    export function clearHistory() {
        history = [];
        totalSum = 0;

        document.getElementById('history').innerHTML = '';
        document.getElementById('sum').textContent = '0';
    }
