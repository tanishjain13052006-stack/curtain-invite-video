const video = document.getElementById('curtainVideo');
const music = document.getElementById('bgMusic');
const tapText = document.querySelector('.tap');
const tapArea = document.getElementById('tapArea');

let started = false;

// Make sure video does not autoplay
video.pause();

function startCurtain() {
  if (started) return;

  video.play();
  music.play().catch(() => {});

  tapText.style.display = 'none';
  started = true;
}

// Works on ALL devices
tapArea.addEventListener('click', startCurtain);
tapArea.addEventListener('touchstart', startCurtain);
