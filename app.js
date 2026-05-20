const pwdInput = document.getElementById('pwd-input');
const pwdBtn = document.getElementById('pwd-btn');
const pwdMsg = document.getElementById('pwd-msg');
const gate = document.getElementById('gate');
const bio = document.getElementById('bio');
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const bar = document.getElementById('bar');

let config;
let playing = false;

fetch('config.json')
  .then(r => r.json())
  .then(c => {
    config = c;
    document.getElementById('username').textContent = config.username;
    document.getElementById('tag').textContent = config.tag;
    audio.src = config.music.url;

    const linksEl = document.getElementById('links');
    config.links.forEach(l => {
      const a = document.createElement('a');
      a.href = l.url;
      a.target = '_blank';
      a.className = 'link-btn';
      a.innerHTML = `<i class="ph ph-${l.icon}"></i> ${l.label}`;
      linksEl.appendChild(a);
    });
  });

pwdBtn.onclick = () => {
  if (pwdInput.value === config.password) {
    gate.classList.add('hidden');
    bio.classList.remove('hidden');
    if (config.music.autoplay) togglePlay();
  } else {
    pwdMsg.textContent = '❌ Senha incorreta';
    pwdMsg.style.color = '#ef4444';
  }
};

playBtn.onclick = togglePlay;

function togglePlay() {
  playing ? audio.pause() : audio.play();
  playing = !playing;
  playBtn.innerHTML = playing ? '<i class="ph ph-pause"></i>' : '<i class="ph ph-play"></i>';
}

audio.addEventListener('timeupdate', () => {
  if (audio.duration) bar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
});

// Clique em qualquer lugar desbloqueia autoplay (política de navegadores)
document.addEventListener('click', () => {
  if (config?.music.autoplay && !playing) togglePlay();
}, { once: true });