//  -------------- songs  cards list

let songs = [
    {
        name: "295 - Siddhu Mooosewala",
        image: "https://cdn-images.dzcdn.net/images/cover/741b1af9845080ac96ded80398d5b87b/500x500.jpg",
        audio: "songs/295.mp3",
    },
    {
        name: "Can You love me again - Jhon newman ",
        image: "https://i.scdn.co/image/ab67616d0000b273acaa16821d39d2954e2f3641",
        audio: "songs/love me again.mp3",
    },
    {
        name: "Amplifier -Imran khan",
        image: "https://images.genius.com/e2bef1be4a9fcc2843aed84985cccb82.590x585x1.jpg",
        audio: "songs/Amplifier_1.mp3",
    },
    {
        name: "Born to Shine - Diljeet Dosanjh",
        image: "https://i.pinimg.com/736x/45/05/88/4505881cf10bb3e53c06f3896270722e.jpg",
        audio: "songs/Born_To_Shine_1.mp3",
    },
    {
        name: "Cheques - Shubh",
        image: "https://pagalfree.com/images/128Cheques%20-%20Still%20Rollin%20128%20Kbps.jpg",
        audio: "songs/Cheques.mp3",
    },
    {
        name: "Millionaire - Honey singh",
        image: "https://i.scdn.co/image/ab67616d0000b273aad3f4b601ae8763b3fc4e88",
        audio: "songs/Millionaire.mp3",
    },
    {
        name: "Pta Chalega - Imran khan",
        image: "https://i.scdn.co/image/ab67616d0000b273d4391b5320816f8bb568ee15",
        audio: "songs/Pata_Chalgea_10.mp3",
    },
    {
        name: "Supreme - Shubh",
        image: "https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1Fbrp1.img?w=1600&h=1599&m=4&q=74",
        audio: "songs/Supreme_1.mp3",
    },
    {
        name: "Aaoge tum kabhi - Local train",
        image: "https://c.saavncdn.com/111/Aalas-Ka-Pedh-Hindi-2015-20231005005130-500x500.jpg",
        audio: "songs/Aaoge tum kabhi.mp3",
    },
    {
        name: "Enemy-Imagine Dragons",
        image: "https://i1.sndcdn.com/artworks-38gNae8qY7Gti4D5-zRbpjw-t1080x1080.jpg",
        audio: "songs/Enemy.mp3",
    },
    {
        name: "Maniac-Honey Singh",
        image: "https://c.saavncdn.com/240/Maniac-Bonus-Track-From-Glory-Hindi-2025-20250707162408-500x500.jpg",
        audio: "songs/Maniac.mp3",
    },
    {
        name: "Sapphire-Ed Sheeran",
        image: "https://raag.fm/image/250/29204/Shape_Of_You_Ed_Sheeran.jpg",
        audio: "songs/Sapphire.mp3",
    },
    {
        name: "Shape of you-Ed Sheeran",
        image: "https://raag.fm/image/250/29204/Shape_Of_You_Ed_Sheeran.jpg",
        audio: "songs/Shape Of You.mp3",
    },
    {
        name: "These Days-Siddhu Moosewala",
        image: "https://cdn-images.dzcdn.net/images/cover/741b1af9845080ac96ded80398d5b87b/500x500.jpg",
        audio: "songs/Thesedays.mp3",
    },
]

// -------------Add cards Inside the cards container

let cardContainer = document.querySelector(".cardcontainer");

songs.forEach((song, index) => {
    cardContainer.innerHTML += `
     <div class="card">
                <button class="play-button" onclick="playCardSong(${index})">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="black">
                        <polygon points="5,3 19,12 5,21" />
                    </svg>
                </button>
                <img class="img" src="${song.image}" alt="">
                <p class="gray ">${song.name}</p>
            </div>` ;

});
//  -----yaha do play buttons hai card or bottom dono
let player = document.getElementById("player");
let playtbtn = document.getElementById("playbtn");
let playIcon = document.getElementById("playicon");
let nextbtn = document.getElementById("nextbtn");
let previousbtn = document.getElementById("previousbtn");
let currentIndex = 0;        // for Next and previous button..
let isplaying = false;

function playCardSong(index) {
    currentIndex = index;
    playCurrentSong();
}


function playCurrentSong() {
    player.src = songs[currentIndex].audio;
    player.play();
    isplaying = true;
    playIcon.src = "svgs/pause.svg"  // Icon change ..
    console.log('BG image:', `url(${songs[currentIndex].image})`);

    //  Set blurred background image of playbar
    let imgUrl = `url(${songs[currentIndex].image})`;
    document.querySelector('.playbar').style.setProperty('--bg-image', imgUrl);

    //  Update song title in playbar
    document.getElementById("song-name").textContent = songs[currentIndex].name;
    // circular song disk  like cd player
    document.getElementById("song-thumbnail").src = songs[currentIndex].image;
}


playtbtn.addEventListener("click", function () {
    if (!isplaying) {
        player.play();
        isplaying = true;
        playIcon.src = "svgs/pause.svg";  // ▶️ to ⏸️
    }
    else {
        player.pause();
        isplaying = false;
        playIcon.src = "svgs/play.svg";  // ⏸️ to ▶️
    }
});

// Next button logic..
nextbtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % songs.length;
    playCurrentSong();
});
//Previous button logic..

previousbtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    playCurrentSong();
});

// progress Bar logic's ----

let currentTime = document.getElementById("currenttime");
let totalDuration = document.getElementById("totalduration");
let progressBar = document.getElementById("progress-bar");

// Format seconds to MM:SS 
function formatTime(time) {
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    return `${min} : ${sec < 10 ? "0" + sec : sec}`;

}
// Update bar while playing

player.addEventListener("timeupdate", () => {
    let current = player.currentTime;
    let duration = player.duration || 0;
    progressBar.value = (current / duration) * 100;

    currentTime.textContent = formatTime(current);
    totalDuration.textContent = formatTime(duration);
});

// Seek bar: jump song

progressBar.addEventListener("input", () => {
    let duration = player.duration || 0;
    player.currentTime = (progressBar.value / 100) * duration;
});

// Autoplay Next songs..
player.addEventListener("ended", () => {
    currentIndex = (currentIndex + 1) % songs.length;
    playCurrentSong();
})

// Volume slider ---
let volumeSlider = document.getElementById("volume-slider");
volumeSlider.addEventListener("input", () => {
    player.volume = volumeSlider.value;
})
// ------------------Search bar filter -----------

// 🎯 Real-time search feature
const searchInput = document.querySelector(".searchbar input");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    const cardContainer = document.querySelector(".cardcontainer");

    const matchedSongs = songs.filter(song =>
        song.name.toLowerCase().includes(query)
    );

    cardContainer.innerHTML = "";

    // If empty search, show all songs again
    if (query === "") {
        showAllSongs();
        return;
    }

    // If no match found
    if (matchedSongs.length === 0) {
        alert("Song not found");
        // Reset search input & show all songs again
        searchInput.value = "";
        showAllSongs();
        return;
    }

    // Show matched songs
    matchedSongs.forEach((song, index) => {
        cardContainer.innerHTML += `
            <div class="card">
                <button class="play-button" onclick="playCardSong(${songs.indexOf(song)})">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="black">
                        <polygon points="5,3 19,12 5,21" />
                    </svg>
                </button>
                <img class="img" src="${song.image}" alt="">
                <p class="gray ">${song.name}</p>
            </div>`;
    });
});

// 🔁 Helper function to show all songs
function showAllSongs() {
    const cardContainer = document.querySelector(".cardcontainer");
    cardContainer.innerHTML = "";
    songs.forEach((song, index) => {
        cardContainer.innerHTML += `
            <div class="card">
                <button class="play-button" onclick="playCardSong(${index})">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="black">
                        <polygon points="5,3 19,12 5,21" />
                    </svg>
                </button>
                <img class="img" src="${song.image}" alt="">
                <p class="gray ">${song.name}</p>
            </div>`;
    });
}


//--------podcasts--------
// 🎙️ Podcasts button - Coming Soon alert
const podcastBtn = document.querySelector('.no');
podcastBtn.addEventListener('click', () => {
    alert("Coming Soon!");
});
alert("Enjoy Your Listening 🎧")



