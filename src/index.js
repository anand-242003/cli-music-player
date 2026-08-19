const fs = require("fs");
const { spawn } = require("child_process");

const songs = fs.readdirSync("./songs");

songs.forEach((song, index) => {
    console.log(index + ": " + song);
});

console.log("\nPress Up/Down to choose a song, Enter to play, Ctrl+C to exit");

let choice = 0;
process.stdin.setRawMode(true);
process.stdin.resume();

process.stdin.on("data", (data) => {
    if (data[0] === 0x03) {
        process.exit();
    }

    if (data[0] === 0x1b && data[1] === 0x5b) {
        if (data[2] === 0x41 && choice > 0) {
            choice--;
            console.log("Selected: " + songs[choice]);
        }
        if (data[2] === 0x42 && choice < songs.length - 1) {
            choice++;
            console.log("Selected: " + songs[choice]);
        }
    }

    if (data[0] === 0x0d) {
        console.log("Playing: " + songs[choice]);
        const songPath = "./songs/" + songs[choice];
        spawn("afplay", [songPath]);
        process.exit();
    }
});
