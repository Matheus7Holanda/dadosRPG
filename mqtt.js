import mqtt from 'https://esm.sh/mqtt';

let client;

export function connectMQTT(onRollReceived) {
client = mqtt.connect('wss://mqtt.astrum.app.br:443/mqtt', {
    username: 'esp32',
    password: 'esp32'
});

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

    if (topic === 'dado/roll' && msg === 'rolar') {
        onRollReceived();
        }
    });
}

export function sendResult(face) {
    if (client) {
        client.publish('dado/result', face.toString());
    }
}
