import "dotenv/config.js";
import { REST, Routes } from "@discordjs/rest";
import fs from "fs";
import path from "path";

const commands = [];
const commandsPath = path.join(process.cwd(), "src", "commands");
for (const file of fs.readdirSync(commandsPath)) {
  if (!file.endsWith(".js")) continue;
  const { data } = await import(path.join(commandsPath, file));
  commands.push(data.toJSON());
}

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
await rest.put(
  Routes.applicationGuildCommands(process.env.DISCORD_CLIENT_ID, process.env.DISCORD_GUILD_ID),
  { body: commands }
);
console.log("✅ Commands registered");
