const WebSocket = require("ws");

const PORT = process.env.PORT || 10000;

const server = new WebSocket.Server({
    port: PORT
});

let players = [];

console.log("server started");

server.on("connection", socket => {

    players.push(socket);

    console.log("player joined");

    socket.on("message", msg => {

        const data = msg.toString();

        console.log("received:", data);

        // 全員へ送信
        players.forEach(player => {

            if (player.readyState === WebSocket.OPEN) {
                player.send(data);
            }

        });

    });

    socket.on("close", () => {

        players = players.filter(p => p !== socket);

        console.log("player left");

    });

});