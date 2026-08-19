process.stdin.setRawMode(true)
process.stdin.on('data', (data) => {
    console.log(JSON.stringify(data.toString()), data)
    if (data[0] === 0x03) {
        process.exit(0)
    }
    if (data[0] === 0x1b && data[1] === 0x5b) {
        console.log('arrow')
        if (data[2] === 0x41) {
            console.log('up')
        }
        if (data[2] === 0x42) {
            console.log('down')
        }
        if (data[2] === 0x43) {
            console.log('right')
        }
        if (data[2] === 0x44) {
            console.log('left')
        }
    }
})