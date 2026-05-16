const Redis = require('ioredis');
require('dotenv').config();
const client = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD
});

// Event listeners
client.on("connect", () => console.log("✅ Connecting to Redis..."));

client.on("ready", () => console.log("🚀 Redis is ready!"));

client.on("error", (err) => console.error("Redis Error:", err));

client.on("close", () => console.log("Redis connection closed"));

module.exports = client;