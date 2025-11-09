const socket = io();



function sendDrawData(data) {
socket.emit('draw', data);
}

socket.on('draw', (data) => {
drawLine(data.x1, data.y1, data.x2, data.y2, data.color, data.size,   false);
});
