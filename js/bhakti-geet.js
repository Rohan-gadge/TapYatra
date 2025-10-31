// Bhakti Geet JavaScript

// Audio Player State
let currentSong = null;
let currentSongIndex = 0;
let isPlaying = false;
let currentPlaylist = [];
let isShuffled = false;
let isRepeating = false;
let currentVolume = 70;

// Sample song data
const songsData = {
    'hanuman-chalisa': {
        title: 'Hanuman Chalisa',
        artist: 'Tulsidas',
        duration: '4:32',
        thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'om-namah-shivaya': {
        title: 'Om Namah Shivaya',
        artist: 'Traditional',
        duration: '6:15',
        thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'govind-bolo': {
        title: 'Govind Bolo Hari Gopal Bolo',
        artist: 'Anup Jalota',
        duration: '5:21',
        thumbnail: 'https://images.unsplash.com/photo-1542048825-4ed16bb2a7ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'ganesha-aarti': {
        title: 'Jai Ganesh Deva',
        artist: 'Traditional',
        duration: '3:45',
        thumbnail: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'raghupati-raghav': {
        title: 'Raghupati Raghav Raja Ram',
        artist: 'Mahatma Gandhi',
        duration: '4:18',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'durga-mata': {
        title: 'Jai Ambe Gauri',
        artist: 'Traditional',
        duration: '5:02',
        thumbnail: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'sai-baba': {
        title: 'Om Sai Ram',
        artist: 'Suresh Wadkar',
        duration: '4:55',
        thumbnail: 'https://images.unsplash.com/photo-1580983563865-4e3b60dea5cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    },
    'vishnu-mantra': {
        title: 'Om Namo Narayanaya',
        artist: 'Traditional',
        duration: '7:33',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&q=80'
    }
};

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const currentSongTitle = document.getElementById('current-song-title');
const currentSongArtist = document.getElementById('current-song-artist');
const currentSongThumb = document.getElementById('current-song-thumb');
const progressBar = document.getElementById('progress-bar');
const progressFill = document.getElementById('progress-fill');
const progressHandle = document.getElementById('progress-handle');
const currentTimeSpan = document.getElementById('current-time');
const totalTimeSpan = document.getElementById('total-time');
const volumeRange = document.getElementById('volume-range');
const repeatBtn = document.getElementById('repeat-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const volumeBtn = document.getElementById('volume-btn');

// Initialize Music Player
function initMusicPlayer() {
    // Add event listeners to all play buttons
    document.querySelectorAll('.play-song-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const songId = btn.getAttribute('data-song');
            if (songId && songsData[songId]) {
                playSong(songId);
            }
        });
    });

    // Player controls
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', togglePlayPause);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', playPreviousSong);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', playNextSong);
    }

    if (repeatBtn) {
        repeatBtn.addEventListener('click', toggleRepeat);
    }

    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', toggleShuffle);
    }

    if (volumeRange) {
        volumeRange.addEventListener('input', (e) => {
            setVolume(e.target.value);
        });
        volumeRange.value = currentVolume;
    }

    if (volumeBtn) {
        volumeBtn.addEventListener('click', toggleMute);
    }

    // Progress bar interaction
    if (progressBar) {
        progressBar.addEventListener('click', seekTo);
    }

    // Action buttons for songs
    initActionButtons();
}

function playSong(songId) {
    const songData = songsData[songId];
    if (!songData) return;

    currentSong = songId;
    
    // Update player UI
    if (currentSongTitle) currentSongTitle.textContent = songData.title;
    if (currentSongArtist) currentSongArtist.textContent = songData.artist;
    if (currentSongThumb) currentSongThumb.src = songData.thumbnail;
    if (totalTimeSpan) totalTimeSpan.textContent = songData.duration;

    // Show audio player
    if (audioPlayer) {
        audioPlayer.style.display = 'flex';
    }

    // Update play button states
    updatePlayButtonStates(songId);
    
    // Simulate playing
    isPlaying = true;
    updatePlayPauseButton();
    
    // Start progress simulation
    startProgressSimulation();

    // Show notification
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Now playing: ${songData.title}`, 'success');
    }
}

function togglePlayPause() {
    isPlaying = !isPlaying;
    updatePlayPauseButton();
    
    if (isPlaying) {
        startProgressSimulation();
    } else {
        stopProgressSimulation();
    }
}

function updatePlayPauseButton() {
    if (playPauseBtn) {
        const icon = playPauseBtn.querySelector('i');
        if (icon) {
            icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        }
    }
}

function updatePlayButtonStates(activeSongId) {
    document.querySelectorAll('.play-song-btn').forEach(btn => {
        const icon = btn.querySelector('i');
        const songId = btn.getAttribute('data-song');
        
        if (songId === activeSongId && isPlaying) {
            icon.className = 'fas fa-pause';
            btn.classList.add('playing');
        } else {
            icon.className = 'fas fa-play';
            btn.classList.remove('playing');
        }
    });
}

function playNextSong() {
    const songKeys = Object.keys(songsData);
    const currentIndex = songKeys.indexOf(currentSong);
    let nextIndex;

    if (isShuffled) {
        nextIndex = Math.floor(Math.random() * songKeys.length);
    } else {
        nextIndex = (currentIndex + 1) % songKeys.length;
    }

    playSong(songKeys[nextIndex]);
}

function playPreviousSong() {
    const songKeys = Object.keys(songsData);
    const currentIndex = songKeys.indexOf(currentSong);
    let prevIndex;

    if (isShuffled) {
        prevIndex = Math.floor(Math.random() * songKeys.length);
    } else {
        prevIndex = currentIndex === 0 ? songKeys.length - 1 : currentIndex - 1;
    }

    playSong(songKeys[prevIndex]);
}

function toggleRepeat() {
    isRepeating = !isRepeating;
    if (repeatBtn) {
        repeatBtn.classList.toggle('active', isRepeating);
    }
}

function toggleShuffle() {
    isShuffled = !isShuffled;
    if (shuffleBtn) {
        shuffleBtn.classList.toggle('active', isShuffled);
    }
}

function setVolume(value) {
    currentVolume = value;
    updateVolumeIcon();
}

function toggleMute() {
    if (currentVolume > 0) {
        setVolume(0);
        if (volumeRange) volumeRange.value = 0;
    } else {
        setVolume(70);
        if (volumeRange) volumeRange.value = 70;
    }
}

function updateVolumeIcon() {
    if (volumeBtn) {
        const icon = volumeBtn.querySelector('i');
        if (currentVolume === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (currentVolume < 50) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    }
}

let progressInterval;
let currentProgress = 0;

function startProgressSimulation() {
    stopProgressSimulation();
    
    progressInterval = setInterval(() => {
        if (isPlaying && currentSong) {
            currentProgress += 1;
            
            // Convert duration to seconds (assuming format is "M:SS")
            const songData = songsData[currentSong];
            const durationParts = songData.duration.split(':');
            const totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
            
            if (currentProgress >= totalSeconds) {
                if (isRepeating) {
                    currentProgress = 0;
                } else {
                    playNextSong();
                    return;
                }
            }
            
            updateProgressDisplay();
        }
    }, 1000);
}

function stopProgressSimulation() {
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

function updateProgressDisplay() {
    if (!currentSong) return;
    
    const songData = songsData[currentSong];
    const durationParts = songData.duration.split(':');
    const totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
    
    const progress = (currentProgress / totalSeconds) * 100;
    
    if (progressFill) {
        progressFill.style.width = `${progress}%`;
    }
    
    if (progressHandle) {
        progressHandle.style.left = `${progress}%`;
    }
    
    if (currentTimeSpan) {
        const minutes = Math.floor(currentProgress / 60);
        const seconds = currentProgress % 60;
        currentTimeSpan.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

function seekTo(e) {
    if (!currentSong || !progressBar) return;
    
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = (clickX / width) * 100;
    
    const songData = songsData[currentSong];
    const durationParts = songData.duration.split(':');
    const totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
    
    currentProgress = Math.floor((percentage / 100) * totalSeconds);
    updateProgressDisplay();
}

function initActionButtons() {
    // Favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                btn.classList.add('favorited');
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Added to favorites!', 'success');
                }
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.classList.remove('favorited');
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Removed from favorites', 'info');
                }
            }
        });
    });

    // Download buttons
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification('Download started!', 'success');
            }
        });
    });

    // Share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (navigator.share) {
                navigator.share({
                    title: 'Bhakti Geet - TapYatra',
                    text: 'Listen to divine music on TapYatra',
                    url: window.location.href
                });
            } else {
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Link copied to clipboard!', 'success');
                }
            }
        });
    });
}

// Search and Filter functionality
function initSearchAndFilters() {
    const musicSearch = document.getElementById('music-search');
    const categoryFilter = document.getElementById('category-filter');
    const deityFilter = document.getElementById('deity-filter');
    const languageFilter = document.getElementById('language-filter');

    if (musicSearch) {
        musicSearch.addEventListener('input', filterSongs);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterSongs);
    }

    if (deityFilter) {
        deityFilter.addEventListener('change', filterSongs);
    }

    if (languageFilter) {
        languageFilter.addEventListener('change', filterSongs);
    }
}

function filterSongs() {
    const searchTerm = document.getElementById('music-search')?.value.toLowerCase() || '';
    const category = document.getElementById('category-filter')?.value || '';
    const deity = document.getElementById('deity-filter')?.value || '';
    const language = document.getElementById('language-filter')?.value || '';

    const songCards = document.querySelectorAll('.song-card');
    
    songCards.forEach(card => {
        const title = card.querySelector('h4')?.textContent.toLowerCase() || '';
        const artist = card.querySelector('p')?.textContent.toLowerCase() || '';
        
        const matchesSearch = title.includes(searchTerm) || artist.includes(searchTerm);
        
        // For demo purposes, show all cards that match search
        // In a real app, you'd have actual category/deity/language data
        const shouldShow = matchesSearch;
        
        card.style.display = shouldShow ? 'block' : 'none';
    });
}

// View toggle functionality
function initViewToggle() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const songsContainer = document.getElementById('songs-container');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.getAttribute('data-view');
            
            // Update active button
            viewButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update container class
            if (songsContainer) {
                songsContainer.className = `songs-container ${view}-view`;
            }
        });
    });
}

// Load more songs
function initLoadMore() {
    const loadMoreBtn = document.getElementById('load-more-songs');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            // Simulate loading more songs
            if (window.TapYatra && window.TapYatra.showLoading) {
                window.TapYatra.showLoading(loadMoreBtn);
            }
            
            setTimeout(() => {
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('More songs loaded!', 'success');
                }
                
                if (window.TapYatra && window.TapYatra.hideLoading) {
                    window.TapYatra.hideLoading(loadMoreBtn, 'Load More Songs <i class="fas fa-chevron-down"></i>');
                }
            }, 1500);
        });
    }
}

// Playlist functionality
function initPlaylists() {
    document.querySelectorAll('.play-playlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const playlistCard = btn.closest('.playlist-card');
            const playlistName = playlistCard.querySelector('h3')?.textContent || 'Playlist';
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`Playing ${playlistName}`, 'success');
            }
            
            // Play first song from the playlist (demo)
            const firstSongId = Object.keys(songsData)[0];
            playSong(firstSongId);
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initMusicPlayer();
    initSearchAndFilters();
    initViewToggle();
    initLoadMore();
    initPlaylists();
    
    console.log('Bhakti Geet page initialized successfully!');
});

// Export for global access
window.BhaktiGeet = {
    playSong,
    togglePlayPause,
    playNextSong,
    playPreviousSong,
    setVolume
};