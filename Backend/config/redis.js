import redis from "redis";

const client = redis.createClient();

client.on("error", (err) => console.log("❌ Redis Error:", err));
client.on("connect", () => console.log("🚀 Redis Connected Successfully"));

await client.connect(); // IMPORTANT

export default client;
