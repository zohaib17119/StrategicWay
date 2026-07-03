import { writeFileSync } from "fs";
import { execSync } from "child_process";
import type { Plugin } from "vite";

export default function VersionPlugin(): Plugin {
  return {
    name: "vite-plugin-version-json",
    apply: "build",
    buildStart() {
      try {
        const version =
          execSync("git rev-parse --short HEAD").toString().trim() ||
          Date.now().toString();
        writeFileSync(
          "public/version.json",
          JSON.stringify({ version }),
          "utf8"
        );
        console.log(`🟢 Version file created: ${version}`);
      } catch (err) {
        console.error("Failed to write version.json", err);
      }
    },
  };
}
