// menyiapkan canvas
const canvas = document.querySelector('#mycanvas');

// atur ukuran canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// tentukan context
const c = canvas.getContext('2d');

// manipulasi canvas

// membuat rectangel(kotak)
// c.fillStyle = 'pink';
// // c.fillStyle = 'pink'; -> warna
// c.strokeStyle = '#999';
// // c.strokeStyle = '#999'; -> warna border
// c.lineWidth = '5';
// // c.lineWidth = '5'; ->  tebal border 

// simpan kotak (ukuran)
// c.rect(50, 50, 300, 300);
// c.fill();
// c.stroke();


// // membuat lingkaran
// c.fillStyle = 'lightgreen';
// c.beginPath();
// c.arc(550, 200, 150, 0,2 * Math.PI);
// // c.arc(550, 200, 150, 0,2 * Math.PI) ukuran&posisi lingkaran
// c.fill();
// c.stroke();


// // membuat path (segitiga)
// c.fillStyle = 'lightblue';
// c.beginPath();
// c.moveTo(900, 50);
// c.lineTo(1050, 350);
// c.lineTo(750, 350);
// c.closePath();
// c.fill();
// c.stroke();

// membuat animasi
let x = 300;
let speed = 3;
let radius = 150;

function draw () {
window.requestAnimationFrame(draw);
c.clearRect(0,0, innerWidth, innerHeight);
console.log('ok!');
c.fillStyle = 'lightgreen';
c.beginPath();
c.arc(x, 200, radius, 0,2 * Math.PI);
c.fill();
c.stroke();

if (x + radius > innerWidth || x - radius < 0 ) {
    speed = -speed;
}

x += speed;
}

draw();