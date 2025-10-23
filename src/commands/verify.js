import { SlashCommandBuilder } from "discord.js";
export const data = new SlashCommandBuilder()
  .setName("verify")
  .setDescription("Start verification flow");
export async function execute(interaction) {
  await interaction.reply({ content: "Verification started (stub).", ephemeral: true });
}
