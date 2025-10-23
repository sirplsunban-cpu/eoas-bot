import "dotenv/config.js";
import { Client, GatewayIntentBits, Partials, Collection, Events } from "discord.js";
import fs from "fs";
import path from "path";
import { connectMongo } from "./models.js";
import { logger } from "./logger.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
  partials: [Partials.Channel, Partials.Message]
});

client.commands = new Collection();

// load commands
const commandsPath = path.join(process.cwd(), "src", "commands");
for (const file of fs.readdirSync(commandsPath)) {
  if (!file.endsWith(".js")) continue;
  const cmd = await import(path.join(commandsPath, file));
  client.commands.set(cmd.data.name, cmd);
}

client.once(Events.ClientReady, (c) => logger.info(`🤖 Logged in as ${c.user.tag}`));

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command.execute(interaction);
  } catch (err) {
    logger.error(err);
    const reply = { content: "Something went wrong.", ephemeral: true };
    if (interaction.replied || interaction.deferred) await interaction.followUp(reply);
    else await interaction.reply(reply);
  }
});

await connectMongo(process.env.MONGO_URI);
client.login(process.env.DISCORD_TOKEN);
