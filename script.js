const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause');
const progress = document.getElementById('progress');
const currentTime = document.getElementById('current-time');
const totalTime = document.getElementById('total-time');
const volumeSlider = document.getElementById('volume');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

const songs = [
    {
        name: 'Daylight',
        artist: 'David Kushner',
        src: './assets/sample-song.mp3',
        art: './assets/album_picture.jpeg'
    },
    {
        name: 'Sample Song 1',
        artist: 'Artist One',
        src: './assets/sample-song1.mp3',
        art: './assets/card2img.jpeg'
    },
    {
        name: 'Sample Song 2',
        artist: 'Artist Two',
        src: './assets/sample-song2.mp3',
        art: './assets/card3img.jpeg'
    }
];

let songIndex = 0;

function loadSong(song) {
    document.getElementById('current-song-tag').innerText = song.name;
    document.getElementById('current-artist-tag').innerText = song.artist;
    document.getElementById('current-album-art').src = song.art;
    audio.src = song.src;
    playPauseBtn.classList.replace('fa-circle-pause', 'fa-circle-play');
}

// Initial load
loadSong(songs[songIndex]);

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.classList.replace('fa-circle-play', 'fa-circle-pause');
    } else {
        audio.pause();
        playPauseBtn.classList.replace('fa-circle-pause', 'fa-circle-play');
    }
});

audio.addEventListener('timeupdate', () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent || 0;
    currentTime.innerText = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
    totalTime.innerText = formatTime(audio.duration);
});

progress.addEventListener('input', () => {
    const time = (progress.value / 100) * audio.duration;
    audio.currentTime = time;
});

volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value / 100;
});

nextBtn.addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
});

prevBtn.addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
});
