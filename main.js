const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');

canvas.width = window.innerWidth - 40;
canvas.height = window.innerHeight - 150;

let drawing = false;
let lastX = 0, lastY = 0;
canvas.addEventListener('mousedown', (e) =>
   {
drawing = true;
[lastX, lastY]=[e.offsetX, e.offsetY];
});

canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseout', () => drawing = false);
canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const x = e.offsetX;
  const y = e.offsetY;
  const color = colorPicker.value;
  const size = brushSize.value;

  drawLine(lastX, lastY, x, y, color, size, true);
  [lastX, lastY] = [x, y];
});

function drawLine(x1, y1, x2, y2, color, size, emit) {
  ctx.strokeStyle = color;
  ctx.lineWidth = size;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.closePath();

  if (!emit) return;
  sendDrawData({ x1, y1, x2, y2, color, size });
}
