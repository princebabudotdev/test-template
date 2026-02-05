import fs from "fs";
import { execSync } from "child_process";

const gitDir = ".git";

// 1️⃣ Remove .git safely (cross-platform)
if (fs.existsSync(gitDir)) {
  fs.rmSync(gitDir, { recursive: true, force: true });
  console.log("🧹 Old git history removed");
} else {
  console.log("ℹ️ No existing git history found");
}

// 2️⃣ Reinitialize git
execSync("git init", { stdio: "inherit" });
execSync("git add .", { stdio: "inherit" });
execSync('git commit -m "Initial commit"', { stdio: "inherit" });

console.log("✅ Fresh git repository initialized");