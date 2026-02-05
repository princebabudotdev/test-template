import fs from "fs";

if (!fs.existsSync(".env")) {
  fs.copyFileSync(".env.example", ".env");
  console.log(".env created");
}
