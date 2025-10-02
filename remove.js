const fs = require('fs');

if (!fs.existsSync("./Logs")) {
    console.log("Logs folder not found")
    throw new Error("Logs folder not found")
}

process.chdir("./Logs")


fs.readdirSync("./",).forEach(file => {
    console.log(`delete files...${file}`);
    fs.unlinkSync(file);
  });
//
process.chdir("../")
fs.rmSync("./Logs", {recursive: true})