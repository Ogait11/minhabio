const gate = document.getElementById('gate');
const bio = document.getElementById('bio');
const audio = document.getElementById('audio');
const video = document.getElementById('bg-video');
let config, playing = false, views = 0;

// Carregar config
fetch('config.json')
  .then(r => r.json())
  .then(c => {
    config = c;
    
    // Dados principais
    document.getElementById('username').textContent = c.username;
    document.getElementById('avatar').src = c.avatar;
    document.getElementById('tagline').textContent = c.tagline;
    document.getElementById('author').textContent = c.author;
    document.getElementById('location').textContent = c.location;
    
    // Background (vídeo)
    if (c.background && c.background.type === 'video') {
      video.src = c.background.src;
      video.muted = true; // Necessário pra autoplay
      video.loop = true;
      video.autoplay = true;
    }
    
    // Discord
    const dc = c.discord;
    if (dc) {
      document.getElementById('discord-avatar').src = dc.avatar;
      document.getElementById('discord-username').textContent = dc.username;
      document.getElementById('discord-discriminator').textContent = dc.discriminator;
      document.getElementById('discord-activity').textContent = dc.status;
    }
    
    // Socials
    const socialsEl = document.getElementById('socials');
    c.socials.forEach(s => {
      const a = document.createElement('a');
      a.href = s.url;
      a.target = '_blank';
      a.innerHTML = `<i class="ph ph-${s.platform}"></i>`;
      socialsEl.appendChild(a);
    });
    
    // Música
    audio.src = c.music.url;
    
    // Views (simulado com localStorage)
    views = parseInt(localStorage.getItem('views') || '0') + 1;
    localStorage.setItem('views', views);
    document.getElementById('views-count').textContent = views;
  });

// Gate
document.getElementById('pwd-btn').onclick = () => {
  if (document.getElementById('pwd-input').value === config.password) {
    gate.classList.add('hidden');
    bio.classList.remove('hidden');
    if (config.music.autoplay) togglePlay();
  } else {
    const msg = document.getElementById('pwd-msg');
    msg.textContent = '❌ Senha incorreta';
    msg.style.color = '#ef4444';
  }
};

// Player
document.getElementById('play-btn').onclick = togglePlay;

function togglePlay() {
  playing ? audio.pause() : audio.play();
  playing = !playing;
  const icon = document.querySelector('#play-btn i');
  icon.className = playing ? 'ph ph-pause' : 'ph ph-play';
}

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    document.getElementById('bar').style.width = `${pct}%`;
  }
});

// Autoplay policy
document.addEventListener('click', () => {
  if (config?.music.autoplay && !playing) togglePlay();
}, { once: true });