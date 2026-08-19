const fs = require("fs");
const { spawn } = require("child_process");

const songs = fs.readdirSync("./songs");

songs.forEach((song, index) => {
    console.log(index + ": " + song);
});

console.log("Choose a song:");

process.stdin.on("data", (data) => {
    const input = data.toString().trim();
    const choice = Number(input);

    const selectedSong = songs[choice];

    console.log("You selected:", selectedSong);

    const songPath = "./songs/" + selectedSong;

    spawn("afplay", [songPath]);
});