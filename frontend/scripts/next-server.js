const { spawn } = require("node:child_process");
const path = require("node:path");
const dotenv = require("dotenv");

// Load environment variables before starting Next.js
dotenv.config({ path: ".env" });

const appenv = process.env.NEXT_PUBLIC_ENV || "development"; 

// Read custom port
let PORT = "3000";
switch (appenv) {
    case "production":
        PORT = process.env.PORT_PRD || "3001";
        break;
    case "quality":
        PORT = process.env.PORT_QAS || "3002";
        break;
    case "development":
    default:
        PORT = process.env.PORT_DEV || "3003";
        break;
}

// Validate port
const port = Number(PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Invalid PORT value in .env file. Must be an integer between 1 and 65535.");
    process.exit(1);
}

// Get Next.js executable
const nextBin = path.join(
    process.cwd(),
    "node_modules",
    "next",
    "dist",
    "bin",
    "next"
);

// Get command (dev or start)
const command = process.argv[2] || "dev";

if (!["dev", "start"].includes(command)) {
    console.error("Invalid command. Use dev or start.");
    process.exit(1);
}

console.log(`Starting Next.js ${command} server on port ${port}...`);

const server = spawn(
    process.execPath,
    [nextBin, command, "-p", String(port)],
    {
        stdio: "inherit",
        env: process.env
    }
);

server.on("exit", (code) => {
    process.exit(code ?? 0);
});