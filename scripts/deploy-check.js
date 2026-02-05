import fs from "fs";

if (!fs.existsSync(".env")) {
  console.error("Missing .env");
  process.exit(1);
}

console.log("Deploy check passed");
