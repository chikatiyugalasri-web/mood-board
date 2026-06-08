function setMood(mood) {

document.body.className = mood;

const link = document.getElementById("playlistLink");

if(mood === "chill"){
link.href = "https://open.spotify.com/";
link.innerText = "😎 Chill Playlist";
}

if(mood === "focus"){
link.href = "https://open.spotify.com/";
link.innerText = "🎯 Focus Playlist";
}

if(mood === "hype"){
link.href = "https://open.spotify.com/";
link.innerText = "🔥 Hype Playlist";
}

if(mood === "sad"){
link.href = "https://open.spotify.com/";
link.innerText = "😢 Sad Playlist";
}

}