import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
await connectDB();
app.listen(env.PORT, () => console.log(`Server running on port ${env.PORT}`));