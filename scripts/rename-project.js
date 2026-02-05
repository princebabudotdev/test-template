import fs from "fs";

const name = process.env.PROJECT_NAME;

const pkg = JSON.parse(fs.readFileSync("package.json"));
pkg.name = name;
fs.writeFileSync("package.json", JSON.stringify(pkg, null, 2));
