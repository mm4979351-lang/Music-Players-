// ===== Music Player JavaScript =====

// Sample songs data (15+ songs using royalty-free audio)
const songs = [
    {
        id: 1,
        title: "Summer Vibes",
        artist: "Chill Wave",
        album: "Sunset Dreams",
        year: 2024,
        duration: "3:45",
        durationSec: 225,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://picsum.photos/300/300?random=1",
        genre: "pop"
    },
    {
        id: 2,
        title: "Midnight Drive",
        artist: "Neon Lights",
        album: "City Nights",
        year: 2024,
        duration: "4:12",
        durationSec: 252,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://picsum.photos/300/300?random=2",
        genre: "electronic"
    },
    {
        id: 3,
        title: "Ocean Breeze",
        artist: "Tropical House",
        album: "Beach Party",
        year: 2023,
        duration: "3:58",
        durationSec: 238,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://picsum.photos/300/300?random=3",
        genre: "pop"
    },
    {
        id: 4,
        title: "Electric Dreams",
        artist: "Synth Wave",
        album: "Retro Future",
        year: 2024,
        duration: "4:33",
        durationSec: 273,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://picsum.photos/300/300?random=4",
        genre: "electronic"
    },
    {
        id: 5,
        title: "Mountain High",
        artist: "Acoustic Soul",
        album: "Nature's Call",
        year: 2023,
        duration: "3:21",
        durationSec: 201,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://picsum.photos/300/300?random=5",
        genre: "classical"
    },
    {
        id: 6,
        title: "Urban Rhythm",
        artist: "Beat Maker",
        album: "Street Sounds",
        year: 2024,
        duration: "4:05",
        durationSec: 245,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        cover: "https://picsum.photos/300/300?random=6",
        genre: "hiphop"
    },
    {
        id: 7,
        title: "Starlight",
        artist: "Celestial",
        album: "Galaxy Dreams",
        year: 2024,
        duration: "3:47",
        durationSec: 227,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        cover: "https://picsum.photos/300/300?random=7",
        genre: "electronic"
    },
    {
        id: 8,
        title: "Rainy Day",
        artist: "Lo-Fi Beats",
        album: "Chill Sessions",
        year: 2023,
        duration: "4:15",
        durationSec: 255,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        cover: "https://picsum.photos/300/300?random=8",
        genre: "pop"
    },
    {
        id: 9,
        title: "Golden Hour",
        artist: "Sunset Collective",
        album: "Evening Glow",
        year: 2024,
        duration: "3:33",
        durationSec: 213,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        cover: "https://picsum.photos/300/300?random=9",
        genre: "pop"
    },
    {
        id: 10,
        title: "Night Sky",
        artist: "Astral Project",
        album: "Cosmic Journey",
        year: 2024,
        duration: "5:02",
        durationSec: 302,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        cover: "https://picsum.photos/300/300?random=10",
        genre: "electronic"
    },
    {
        id: 11,
        title: "Coffee Morning",
        artist: "Jazz Cafe",
        album: "Morning Brew",
        year: 2023,
        duration: "4:28",
        durationSec: 268,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
        cover: "https://picsum.photos/300/300?random=11",
        genre: "jazz"
    },
    {
        id: 12,
        title: "Party Time",
        artist: "DJ Energy",
        album: "Club Hits",
        year: 2024,
        duration: "3:51",
        durationSec: 231,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
        cover: "https://picsum.photos/300/300?random=12",
        genre: "electronic"
    },
    {
        id: 13,
        title: "Peaceful Mind",
        artist: "Meditation Mix",
        album: "Zen Garden",
        year: 2023,
        duration: "5:15",
        durationSec: 315,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
        cover: "https://picsum.photos/300/300?random=13",
        genre: "classical"
    },
    {
        id: 14,
        title: "Street Flow",
        artist: "Hip Hop Nation",
        album: "Urban Tales",
        year: 2024,
        duration: "3:42",
        durationSec: 222,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
        cover: "https://picsum.photos/300/300?random=14",
        genre: "hiphop"
    },
    {
        id: 15,
        title: "Winter Snow",
        artist: "Frost Symphony",
        album: "Snowflake Melody",
        year: 2023,
        duration: "4:08",
        durationSec: 248,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
        cover: "https://picsum.photos/300/300?random=15",
        genre: "classical"
    },
    {
        id: 16,
        title: "Summer Party",
        artist: "Beach Club",
        album: "Poolside Hits",
        year: 2024,
        duration: "3:55",
        durationSec: 235,
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
        cover: "https://picsum.photos/300/300?random=16",
        genre: "pop"
    }
];

// Player State
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isMuted = false;
let volume = 0.7;
let currentTime = 0;
let duration = 0;
let shuffleQueue = [...songs];
let likedSongs = [];
let queue = [];
let searchQuery = '';
let playlists = [];

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const progressHandle = document.getElementById('progressHandle');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLevel = document.getElementById('volumeLevel');
const volumeBtn = document.getElementById('volumeBtn');
const likeBtn = document.getElementById('likeBtn');
const addQueueBtn = document.getElementById('addQueueBtn');

// Bar controls
const barPlayBtn = document.getElementById('barPlayBtn');
const barPrevBtn = document.getElementById('barPrevBtn');
const barNextBtn = document.getElementById('barNextBtn');
const barShuffleBtn = document.getElementById('barShuffleBtn');
const barRepeatBtn = document.getElementById('barRepeatBtn');
const barProgressBar = document.getElementById('barProgressBar');
const barProgress = document.getElementById('barProgress');
const barCurrentTime = document.getElementById('barCurrentTime');
const barTotalTime = document.getElementById('barTotalTime');

// Display elements
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const albumName = document.getElementById('albumName');
const songYear = document.getElementById('songYear');
const songDuration = document.getElementById('songDuration');
const albumArt = document.getElementById('albumArt');
const currentArt = document.getElementById('currentArt');
const miniAlbumArt = document.getElementById('miniAlbumArt');
const miniSongTitle = document.getElementById('miniSongTitle');
const miniSongArtist = document.getElementById('miniSongArtist');

// List containers
const queueList = document.getElementById('queueList');
const playlistGrid = document.getElementById('playlistGrid');
const sidebarPlaylist = document.getElementById('sidebarPlaylist');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const searchResultsSection = document.getElementById('searchResultsSection');
const likedSongsGrid = document.getElementById('likedSongsGrid');
const likedSongsSection = document.getElementById('likedSongsSection');
const likedCount = document.getElementById('likedCount');
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const contentArea = document.getElementById('contentArea');

// ===== Initialize Player =====

function init() {
    loadSong(songs[currentSongIndex]);
    renderPlaylist();
    renderQueue();
    renderSidebarPlaylist();
    setupEventListeners();
    updateVolume(volume);
    setupNavigation();
}

// Load song
function loadSong(song) {
    audioPlayer.src = song.src;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    albumName.textContent = song.album;
    songYear.textContent = song.year;
    songDuration.textContent = song.duration;
    currentArt.src = song.cover;
    miniAlbumArt.querySelector('img').src = song.cover;
    miniSongTitle.textContent = song.title;
    miniSongTitle.href = '#';
    miniSongArtist.textContent = song.artist;
    totalTimeEl.textContent = song.duration;
    barTotalTime.textContent = song.duration;
    
    // Update liked state
    updateLikeButton();
    
    // Update sidebar
    renderSidebarPlaylist();
}

// Play song
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    barPlayBtn.innerHTML = '<i class="fas fa-pause"></i>';
    albumArt.classList.add('playing');
    audioPlayer.play().catch(e => console.log('Autoplay blocked:', e));
}

// Pause song
function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    barPlayBtn.innerHTML = '<i class="fas fa-play"></i>';
    albumArt.classList.remove('playing');
    audioPlayer.pause();
}

// Toggle play/pause
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Play next song
function playNext() {
    if (queue.length > 0) {
        const nextSong = queue.shift();
        currentSongIndex = songs.findIndex(s => s.id === nextSong.id);
    } else if (isShuffle) {
        const randomIndex = Math.floor(Math.random() * shuffleQueue.length);
        const nextSong = shuffleQueue[randomIndex];
        currentSongIndex = songs.findIndex(s => s.id === nextSong.id);
    } else {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }
    }
    loadSong(songs[currentSongIndex]);
    playSong();
    renderQueue();
}

// Play previous song
function playPrev() {
    if (currentTime > 3) {
        audioPlayer.currentTime = 0;
    } else {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = songs.length - 1;
        }
        loadSong(songs[currentSongIndex]);
        playSong();
        renderQueue();
    }
}

// Toggle shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
    barShuffleBtn.classList.toggle('active', isShuffle);
    if (isShuffle) {
        shuffleQueue = [...songs].sort(() => Math.random() - 0.5);
    } else {
        shuffleQueue = [...songs];
    }
    showToast(isShuffle ? 'Shuffle enabled' : 'Shuffle disabled');
}

// Toggle repeat
function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
    barRepeatBtn.classList.toggle('active', isRepeat);
    audioPlayer.loop = isRepeat;
    showToast(isRepeat ? 'Repeat enabled' : 'Repeat disabled');
}

// Update progress
function updateProgress(e) {
    const { currentTime: ct, duration: dur } = e.srcElement;
    if (isNaN(dur)) return;
    
    currentTime = ct;
    duration = dur;
    
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    barProgress.style.width = `${progressPercent}%`;
    
    currentTimeEl.textContent = formatTime(currentTime);
    barCurrentTime.textContent = formatTime(currentTime);
}

// Seek to position
function seekTo(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percent = x / width;
    const seekTime = percent * duration;
    
    audioPlayer.currentTime = seekTime;
    progress.style.width = `${percent * 100}%`;
    barProgress.style.width = `${percent * 100}%`;
}

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update volume
function updateVolume(val) {
    volume = val;
    audioPlayer.volume = volume;
    volumeLevel.style.width = `${volume * 100}%`;
    
    if (volume === 0) {
        volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else if (volume < 0.5) {
        volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
    } else {
        volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    }
}

// Volume slider click
function handleVolumeClick(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percent = x / width;
    updateVolume(Math.max(0, Math.min(1, percent)));
}

// Toggle mute
function toggleMute() {
    if (isMuted) {
        audioPlayer.muted = false;
        isMuted = false;
        volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        updateVolume(volume);
    } else {
        audioPlayer.muted = true;
        isMuted = true;
        volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        volumeLevel.style.width = '0%';
    }
}

// Toggle like
function toggleLike() {
    const currentSong = songs[currentSongIndex];
    const index = likedSongs.findIndex(s => s.id === currentSong.id);
    
    if (index === -1) {
        likedSongs.push(currentSong);
        showToast(`Added to liked songs: ${currentSong.title}`);
    } else {
        likedSongs.splice(index, 1);
        showToast(`Removed from liked songs: ${currentSong.title}`);
    }
    
    updateLikeButton();
    renderLikedSongs();
    
    // Show liked songs section after liking
    showLikedSongsPage();
}

function showLikedSongsPage() {
    // Hide other sections
    searchResultsSection.classList.add('hidden');
    likedSongsSection.classList.remove('hidden');
    
    // Update nav
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(n => n.classList.remove('active'));
    document.querySelector('[data-page="library"]').classList.add('active');
    
    renderLikedSongs();
}

function updateLikeButton() {
    const currentSong = songs[currentSongIndex];
    const isLiked = likedSongs.some(s => s.id === currentSong.id);
    likeBtn.classList.toggle('liked', isLiked);
    likeBtn.innerHTML = isLiked ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
}

// Add to queue
function addToQueue() {
    const currentSong = songs[currentSongIndex];
    queue.push(currentSong);
    showToast(`Added to queue: ${currentSong.title}`);
}

// ===== Search Functionality =====

function searchSongs(query) {
    searchQuery = query.toLowerCase().trim();
    
    if (searchQuery === '') {
        searchResultsSection.classList.add('hidden');
        searchClear.classList.remove('visible');
        return;
    }
    
    searchClear.classList.add('visible');
    
    // Show search results page when typing
    showSearchResultsPage();
    
    const results = songs.filter(song => 
        song.title.toLowerCase().includes(searchQuery) ||
        song.artist.toLowerCase().includes(searchQuery) ||
        song.album.toLowerCase().includes(searchQuery) ||
        song.genre.toLowerCase().includes(searchQuery)
    );
    
    renderSearchResults(results);
}

function showSearchResultsPage() {
    // Hide liked songs, show search results
    likedSongsSection.classList.add('hidden');
    searchResultsSection.classList.remove('hidden');
    
    // Update nav
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(n => n.classList.remove('active'));
    document.querySelector('[data-page="search"]').classList.add('active');
}

function renderSearchResults(results) {
    searchResultsSection.classList.remove('hidden');
    likedSongsSection.classList.add('hidden');
    
    if (results.length === 0) {
        searchResultsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No results found</h3>
                <p>Try different keywords or check your spelling</p>
            </div>
        `;
        return;
    }
    
    searchResultsGrid.innerHTML = results.map((song, index) => `
        <div class="playlist-card" data-index="${songs.findIndex(s => s.id === song.id)}">
            <img src="${song.cover}" alt="${song.title}" class="card-image">
            <button class="card-play-btn" data-index="${songs.findIndex(s => s.id === song.id)}">
                <i class="fas fa-play"></i>
            </button>
            <div class="card-actions">
                <button class="card-action-btn like-search-btn ${likedSongs.some(s => s.id === song.id) ? 'liked' : ''}" data-id="${song.id}" title="Like">
                    <i class="${likedSongs.some(s => s.id === song.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="card-action-btn add-queue-search-btn" data-id="${song.id}" title="Add to Queue">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <h3 class="card-title">${song.title}</h3>
            <p class="card-description">${song.artist} • ${song.album}</p>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.like-search-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            const song = songs.find(s => s.id === songId);
            const isLiked = likedSongs.some(s => s.id === songId);
            
            if (isLiked) {
                likedSongs = likedSongs.filter(s => s.id !== songId);
            } else {
                likedSongs.push(song);
            }
            
            renderSearchResults(results);
            renderLikedSongs();
        });
    });
    
    document.querySelectorAll('.add-queue-search-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            const song = songs.find(s => s.id === songId);
            queue.push(song);
            showToast(`Added to queue: ${song.title}`);
        });
    });
    
    // Add play listeners
    document.querySelectorAll('.card-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSongIndex = parseInt(btn.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderQueue();
        });
    });
    
    document.querySelectorAll('.playlist-card').forEach(card => {
        card.addEventListener('click', () => {
            currentSongIndex = parseInt(card.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderQueue();
        });
    });
}

// ===== Render Functions =====

// Render playlist grid
function renderPlaylist() {
    playlistGrid.innerHTML = songs.map((song, index) => `
        <div class="playlist-card" data-index="${index}">
            <img src="${song.cover}" alt="${song.title}" class="card-image">
            <button class="card-play-btn" data-index="${index}">
                <i class="fas fa-play"></i>
            </button>
            <div class="card-actions">
                <button class="card-action-btn like-card-btn ${likedSongs.some(s => s.id === song.id) ? 'liked' : ''}" data-id="${song.id}" title="Like">
                    <i class="${likedSongs.some(s => s.id === song.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="card-action-btn add-queue-card-btn" data-id="${song.id}" title="Add to Queue">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <h3 class="card-title">${song.title}</h3>
            <p class="card-description">${song.artist} • ${song.album}</p>
        </div>
    `).join('');
    
    // Add click listeners
    document.querySelectorAll('.card-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSongIndex = parseInt(btn.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderQueue();
        });
    });
    
    document.querySelectorAll('.playlist-card').forEach(card => {
        card.addEventListener('click', () => {
            currentSongIndex = parseInt(card.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderQueue();
        });
    });
    
    // Like buttons
    document.querySelectorAll('.like-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            const song = songs.find(s => s.id === songId);
            const isLiked = likedSongs.some(s => s.id === songId);
            
            if (isLiked) {
                likedSongs = likedSongs.filter(s => s.id !== songId);
                showToast(`Removed from liked songs: ${song.title}`);
            } else {
                likedSongs.push(song);
                showToast(`Added to liked songs: ${song.title}`);
            }
            
            renderPlaylist();
            renderSidebarPlaylist();
            renderLikedSongs();
        });
    });
    
    // Add queue buttons
    document.querySelectorAll('.add-queue-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            const song = songs.find(s => s.id === songId);
            queue.push(song);
            showToast(`Added to queue: ${song.title}`);
        });
    });
}

// Render queue
function renderQueue() {
    const displayQueue = queue.length > 0 ? queue : songs.slice(currentSongIndex + 1);
    
    if (displayQueue.length === 0) {
        queueList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-music"></i>
                <h3>Queue is empty</h3>
                <p>Add songs to your queue</p>
            </div>
        `;
        return;
    }
    
    queueList.innerHTML = displayQueue.map((song, index) => `
        <div class="queue-item" data-index="${songs.findIndex(s => s.id === song.id)}">
            <img src="${song.cover}" alt="${song.title}" class="queue-item-img">
            <div class="queue-item-info">
                <div class="queue-song-title">${song.title}</div>
                <div class="queue-song-artist">${song.artist}</div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.queue-item').forEach(item => {
        item.addEventListener('click', () => {
            currentSongIndex = parseInt(item.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderQueue();
        });
    });
}

// Render sidebar playlist
function renderSidebarPlaylist() {
    sidebarPlaylist.innerHTML = songs.slice(0, 8).map((song, index) => `
        <div class="queue-item ${index === currentSongIndex ? 'playing' : ''}" data-index="${index}">
            <img src="${song.cover}" alt="${song.title}" class="queue-item-img">
            <div class="queue-item-info">
                <div class="queue-song-title">${song.title}</div>
                <div class="queue-song-artist">${song.artist}</div>
            </div>
        </div>
    `).join('');
    
    sidebarPlaylist.querySelectorAll('.queue-item').forEach(item => {
        item.addEventListener('click', () => {
            currentSongIndex = parseInt(item.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
            renderSidebarPlaylist();
        });
    });
}

// Render liked songs
function renderLikedSongs() {
    likedCount.textContent = `${likedSongs.length} songs`;
    
    if (likedSongs.length === 0) {
        likedSongsGrid.innerHTML = `
            <div class="no-results">
                <i class="far fa-heart"></i>
                <h3>No liked songs yet</h3>
                <p>Songs you like will appear here</p>
            </div>
        `;
        return;
    }
    
    likedSongsGrid.innerHTML = likedSongs.map((song) => `
        <div class="playlist-card" data-index="${songs.findIndex(s => s.id === song.id)}">
            <img src="${song.cover}" alt="${song.title}" class="card-image">
            <button class="card-play-btn" data-index="${songs.findIndex(s => s.id === song.id)}">
                <i class="fas fa-play"></i>
            </button>
            <div class="card-actions">
                <button class="card-action-btn like-card-btn liked" data-id="${song.id}" title="Unlike">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="card-action-btn add-queue-card-btn" data-id="${song.id}" title="Add to Queue">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <h3 class="card-title">${song.title}</h3>
            <p class="card-description">${song.artist} • ${song.album}</p>
        </div>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('#likedSongsGrid .card-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSongIndex = parseInt(btn.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
        });
    });
    
    document.querySelectorAll('#likedSongsGrid .playlist-card').forEach(card => {
        card.addEventListener('click', () => {
            currentSongIndex = parseInt(card.dataset.index);
            loadSong(songs[currentSongIndex]);
            playSong();
        });
    });
    
    document.querySelectorAll('#likedSongsGrid .like-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            likedSongs = likedSongs.filter(s => s.id !== songId);
            renderLikedSongs();
            renderPlaylist();
            showToast('Removed from liked songs');
        });
    });
    
    document.querySelectorAll('#likedSongsGrid .add-queue-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const songId = parseInt(btn.dataset.id);
            const song = songs.find(s => s.id === songId);
            queue.push(song);
            showToast(`Added to queue: ${song.title}`);
        });
    });
}

// ===== Toast Notification =====

function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease forwards';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

// ===== Navigation =====

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            
            // Remove active class from all
            navItems.forEach(n => n.classList.remove('active'));
            
            if (page === 'home') {
                item.classList.add('active');
                searchResultsSection.classList.add('hidden');
                likedSongsSection.classList.add('hidden');
                searchInput.value = '';
                searchClear.classList.remove('visible');
            } else if (page === 'search') {
                item.classList.add('active');
                searchInput.focus();
            } else if (page === 'library') {
                item.classList.add('active');
                searchResultsSection.classList.add('hidden');
                likedSongsSection.classList.remove('hidden');
                renderLikedSongs();
            }
        });
    });
    
    // Liked songs button in sidebar
    document.getElementById('likedSongsBtn').addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        document.querySelector('[data-page="library"]').classList.add('active');
        searchResultsSection.classList.add('hidden');
        likedSongsSection.classList.remove('hidden');
        renderLikedSongs();
    });
}

// ===== Event Listeners =====

function setupEventListeners() {
    // Main controls
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', playPrev);
    nextBtn.addEventListener('click', playNext);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    likeBtn.addEventListener('click', toggleLike);
    addQueueBtn.addEventListener('click', addToQueue);
    
    // Progress bar
    progressBar.addEventListener('click', seekTo);
    barProgressBar.addEventListener('click', seekTo);
    
    // Volume
    volumeSlider.addEventListener('click', handleVolumeClick);
    volumeBtn.addEventListener('click', toggleMute);
    
    // Bar controls
    barPlayBtn.addEventListener('click', togglePlay);
    barPrevBtn.addEventListener('click', playPrev);
    barNextBtn.addEventListener('click', playNext);
    barShuffleBtn.addEventListener('click', toggleShuffle);
    barRepeatBtn.addEventListener('click', toggleRepeat);
    
    // Search
    searchInput.addEventListener('input', (e) => searchSongs(e.target.value));
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchSongs(searchInput.value);
        }
    });
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchSongs('');
        // Return to home view
        searchResultsSection.classList.add('hidden');
        likedSongsSection.classList.add('hidden');
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(n => n.classList.remove('active'));
        document.querySelector('[data-page="home"]').classList.add('active');
    });
    
    // Audio events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', () => {
        if (!isRepeat) {
            playNext();
        }
    });
    
    audioPlayer.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audioPlayer.duration);
        barTotalTime.textContent = formatTime(audioPlayer.duration);
        duration = audioPlayer.duration;
    });
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;
        
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        } else if (e.code === 'ArrowRight') {
            playNext();
        } else if (e.code === 'ArrowLeft') {
            playPrev();
        } else if (e.code === 'ArrowUp') {
            updateVolume(Math.min(1, volume + 0.1));
        } else if (e.code === 'ArrowDown') {
            updateVolume(Math.max(0, volume - 0.1));
        } else if (e.code === 'KeyM') {
            toggleMute();
        } else if (e.code === 'KeyL') {
            toggleLike();
        }
    });
    
    // Header navigation
    document.getElementById('prevPageBtn').addEventListener('click', () => {
        window.history.back();
    });
    
    document.getElementById('nextPageBtn').addEventListener('click', () => {
        window.history.forward();
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebar = document.querySelector('.sidebar');

if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    });
}

// Close sidebar when clicking nav items on mobile
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        }
    });
});

