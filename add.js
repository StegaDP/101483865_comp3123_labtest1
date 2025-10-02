const fs = require('fs');


fs.mkdirSync("Logs", {recursive: true})

process.chdir("./Logs")

for (let i = 0; i < 10; i++) {
    fs.writeFileSync(`./log${i}.txt`, "Hello World")
    console.log(`log${i}.txt`)
}