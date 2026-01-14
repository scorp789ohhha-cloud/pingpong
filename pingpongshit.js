const table = document.getElementById("table");
const left = document.getElementById("paddle-left");
const right = document.getElementById("paddle-right");
const ball = document.getElementById("ball");

const tableH = 400;
const tableW = 800;
const paddleH = 80;

/* styles */
table.style.position = "relative";
table.style.width = tableW + "px";
table.style.height = tableH + "px";
table.style.background = "black";
table.style.margin = "auto";

[left, right].forEach(p => {
  p.style.position = "absolute";
  p.style.width = "10px";
  p.style.height = paddleH + "px";
  p.style.background = "white";
});

left.style.left = "0px";
right.style.right = "0px";

ball.style.position = "absolute";
ball.style.width = "10px";
ball.style.height = "10px";
ball.style.background = "white";
ball.style.borderRadius = "50%";

/* positions */
let ly = 160, ry = 160;
let bx = 395, by = 195;
let bvx = 4, bvy = 4;

/* ping sound (0.09s) */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioCtx();

function ping() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const t = audioCtx.currentTime;

  osc.type = "sine";
  osc.frequency.value = 880;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

  osc.start(t);
  osc.stop(t + 0.09);
}

document.addEventListener("mousemove", e => {
  const r = table.getBoundingClientRect();
  ly = e.clientY - r.top - paddleH / 2;
  audioCtx.resume();
});

function loop() {
  bx += bvx;
  by += bvy;

  if (by <= 0 || by >= tableH - 10) {
    bvy *= -1;
    ping();
  }

  if (bx <= 10 && by > ly && by < ly + paddleH) {
    bvx *= -1;
    ping();
  }

  if (bx >= tableW - 20 && by > ry && by < ry + paddleH) {
    bvx *= -1;
    ping();
  }

  if (bx < 0 || bx > tableW) {
    bx = 395;
    by = 195;
  }

  ry += (by - (ry + paddleH / 2)) * 0.05;

  left.style.top = ly + "px";
  right.style.top = ry + "px";
  ball.style.left = bx + "px";
  ball.style.top = by + "px";

  requestAnimationFrame(loop);
}

loop();
