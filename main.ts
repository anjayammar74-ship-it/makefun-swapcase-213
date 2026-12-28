import fs from "fs";
const file = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + file);
fs.writeFileSync("/output/" + file.replace(".in", ".out"), data.map(b => (b | 32) >= 97 && (b | 32) <= 122 ? b ^ 32 : b));
