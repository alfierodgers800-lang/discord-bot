import 'dotenv/config';
import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import fs from 'node:fs';
import path from 'node:path';

const token = process.env.DISCORD_TOKEN!;
const clientId = process.env.CLIENT_ID!;
const guildId = process.env.GUILD_ID; // optional for guild-scoped quicker updates

type CommandJSON = ReturnType<SlashCommandBuilder['toJSON']>;

async function collectCommands(): Promise<CommandJSON[]> {
  const dir = path.join(process.cwd(), 'src', 'commands');
  if (!fs.existsSync(dir)) return [];
  const out: CommandJSON[] = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.ts')) continue;
    const full = path.join(dir, file);
    try {
      // Convert Windows path to proper file:// URL for ES modules
      const fileUrl = `file:///${full.replace(/\\/g, '/')}`;
      const mod = await import(fileUrl);
      const cmd = mod.default;
      if (cmd?.data?.toJSON) out.push(cmd.data.toJSON());
    } catch (err) {
      console.error(`Failed to load command from ${file}:`, err);
    }
  }
  return out;
}

async function main() {
  const commands = await collectCommands();
  const rest = new REST({ version: '10' }).setToken(token);
  if (guildId) {
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
    console.log(`Registered ${commands.length} guild commands to ${guildId}`);
  } else {
    await rest.put(Routes.applicationCommands(clientId), { body: commands });
    console.log(`Registered ${commands.length} global commands`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


