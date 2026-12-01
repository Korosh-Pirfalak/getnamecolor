import fs from "node:fs";
import path from "node:path";

const [iconId, ...args] = process.argv.slice(2);

const force = args.includes("--force");

const outputDir = path.resolve("src/assets/icons");

function exit(message) {
  console.error(`\n❌ ${message}\n`);
  process.exit(1);
}

if (!iconId || !iconId.includes(":")) {
  exit("Usage: npm run icon -- lucide:github");
}

const [prefix, iconName] = iconId.split(":");

if (!/^[a-z0-9-]+$/.test(prefix) || !/^[a-z0-9-]+$/.test(iconName)) {
  exit("Invalid icon name.");
}

const packagePath = `@iconify-json/${prefix}/icons.json`;

let collection;

try {
  collection = JSON.parse(
    fs.readFileSync(path.resolve("node_modules", packagePath), "utf8"),
  );
} catch {
  exit(`Icon collection "${prefix}" is not installed.`);
}

const icon = collection.icons[iconName];

if (!icon) {
  exit(`Icon "${iconName}" was not found in "${prefix}".`);
}

const width = icon.width ?? collection.width ?? 24;
const height = icon.height ?? collection.height ?? 24;

const svg = [
  `<svg xmlns="http://www.w3.org/2000/svg"`,
  ` width="${width}" height="${height}"`,
  ` viewBox="0 0 ${width} ${height}">`,
  icon.body,
  `</svg>`,
].join("");

fs.mkdirSync(outputDir, { recursive: true });

const outputPath = path.join(outputDir, `${iconName}.svg`);

if (fs.existsSync(outputPath) && !force) {
  exit(`File "${iconName}.svg" already exists. Use --force to overwrite.`);
}

fs.writeFileSync(outputPath, svg, "utf8");

console.log(`\n✅ Icon downloaded successfully!`);
console.log(`📁 ${path.relative(process.cwd(), outputPath)}\n`);
