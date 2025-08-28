import 'dotenv/config';
import { Client, Collection, GatewayIntentBits, Partials, ActivityType } from 'discord.js';
import path from 'node:path';
import fs from 'node:fs';

export type SlashCommand = {
  data: any; // SlashCommandBuilder-like JSON
  execute: (interaction: any) => Promise<any>;
  guildOnly?: boolean;
};

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel, Partials.Message, Partials.Reaction, Partials.User]
});

const commands = new Collection<string, SlashCommand>();

async function loadCommands() {
  const commandsDir = path.join(process.cwd(), 'src', 'commands');
  if (!fs.existsSync(commandsDir)) return;
  
  for (const file of fs.readdirSync(commandsDir)) {
    if (!file.endsWith('.ts')) continue;
    
    try {
      // Convert Windows path to proper file:// URL for ES modules
      const fullPath = path.join(process.cwd(), 'src', 'commands', file);
      const fileUrl = `file:///${fullPath.replace(/\\/g, '/')}`;
      
      const mod = await import(fileUrl);
      const cmd: SlashCommand = mod.default;
      
      if (!cmd?.data?.name) {
        console.log(`Skipping ${file}: missing data.name`);
        continue;
      }
      
      commands.set(cmd.data.name, cmd);
      console.log(`✅ Loaded /${cmd.data.name}`);
    } catch (err) {
      console.error(`❌ Failed to load command ${file}:`, err);
    }
  }
}

loadCommands().catch(console.error);

client.once('ready', async () => {
  console.log(`✅ Bot is online! Logged in as ${client.user?.tag}`);
  client.user?.setPresence({ activities: [{ name: '/help', type: ActivityType.Listening }], status: 'online' });
});

client.on('interactionCreate', async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      const command = commands.get(interaction.commandName);
      if (!command) return;
      await command.execute(interaction);
    } else if (interaction.isButton() && interaction.customId.startsWith('verify:')) {
      const { default: handleVerify } = await import('./interactions/buttons/verify.js');
      await (handleVerify as (i: any) => Promise<any>)(interaction);
    }
  } catch (error) {
    console.error(error);
    if ('reply' in interaction) {
      try {
        if (interaction.deferred || interaction.replied) await (interaction as any).followUp({ content: 'There was an error.', ephemeral: true });
        else await (interaction as any).reply({ content: 'There was an error.', ephemeral: true });
      } catch {}
    }
  }
});

client.login(process.env.DISCORD_TOKEN);


