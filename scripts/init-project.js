import readline from "readline";
import { execSync } from "child_process";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = q => new Promise(r => rl.question(q, r));

(async () => {
  const projectName = await ask("Project name: ");
  const clientName = await ask("Client name: ");

  process.env.PROJECT_NAME = projectName;
  process.env.CLIENT_NAME = clientName;

  execSync("node scripts/rename-project.js", { stdio: "inherit" });
  execSync("node scripts/setup-env.js", { stdio: "inherit" });
  execSync("node scripts/reset-git.js", { stdio: "inherit" });

  rl.close();
})();
