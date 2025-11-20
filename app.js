const fs = require("fs");
const { execSync } = require("child_process");

const INPUT_FILE = "text.txt";

try {
  const lines = fs.readFileSync(INPUT_FILE, "utf-8").split("\n").filter(Boolean);

  lines.forEach((line, idx) => {
    // Split the line into the first word and the sentence part
    const [indexPart, ...contentParts] = line.split("–"); // en dash or hyphen
    if (!indexPart || !contentParts.length) {
      console.log(` Skipping invalid line ${idx + 1}:`, line);
      return;
    }

    const index = indexPart.trim();
    const content = contentParts.join("–").trim();

    // Output filename
    const outputFile = `${index}.wav`;

    // Build command
    const cmd = `python3 -m piper -m en_US-lessac-medium -f "${outputFile}" -- "${index} – ${content}"`;

    console.log(`🔊 Generating: ${outputFile}`);
    console.log(`> ${cmd}`);

    try {
      execSync(cmd, { stdio: "inherit" });
    } catch (err) {
      console.error(` Error generating ${index}:`, err.message);
    }
  });

  console.log("All lines processed.");
} catch (err) {
  console.error("❌ Failed to read text file:", err.message);
}
