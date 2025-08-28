import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, User } from 'discord.js';
import Database from 'better-sqlite3';

const db = new Database('data.db');
db.prepare('CREATE TABLE IF NOT EXISTS vouches (id INTEGER PRIMARY KEY, userId TEXT, fromId TEXT, reason TEXT, createdAt INTEGER)').run();

export default {
  data: new SlashCommandBuilder()
    .setName('vouch')
    .setDescription('Vouch for a user or show leaderboards')
    .addSubcommand(sc => sc.setName('add').setDescription('Add a vouch')
      .addUserOption(o => o.setName('user').setDescription('User to vouch for').setRequired(true))
      .addStringOption(o => o.setName('reason').setDescription('Reason').setRequired(false)))
    .addSubcommand(sc => sc.setName('stats').setDescription('Show vouch stats')
      .addUserOption(o => o.setName('user').setDescription('User to show stats for').setRequired(false)))
    .addSubcommand(sc => sc.setName('top').setDescription('Show top vouches')),
  async execute(interaction: ChatInputCommandInteraction) {
    const sub = interaction.options.getSubcommand();
    if (sub === 'add') {
      const user = interaction.options.getUser('user', true);
      const reason = interaction.options.getString('reason') ?? 'No reason provided';
      db.prepare('INSERT INTO vouches (userId, fromId, reason, createdAt) VALUES (?, ?, ?, ?)')
        .run(user.id, interaction.user.id, reason, Date.now());
      await interaction.reply({ content: `Vouched for ${user.tag}.`, ephemeral: true });
    } else if (sub === 'stats') {
      const user = interaction.options.getUser('user') ?? interaction.user;
      const count = db.prepare('SELECT COUNT(*) as c FROM vouches WHERE userId = ?').get(user.id).c as number;
      const embed = new EmbedBuilder().setTitle(`Vouches for ${user.tag}`).setDescription(`${count} vouches`).setColor(0x2DD4BF);
      await interaction.reply({ embeds: [embed] });
    } else if (sub === 'top') {
      const rows = db.prepare('SELECT userId, COUNT(*) as c FROM vouches GROUP BY userId ORDER BY c DESC LIMIT 10').all() as { userId: string; c: number; }[];
      const lines: string[] = [];
      for (const [i, r] of rows.entries()) {
        let name = r.userId;
        try { const u = await interaction.client.users.fetch(r.userId); name = (u as User).tag; } catch {}
        lines.push(`#${i+1} ${name} - ${r.c}`);
      }
      await interaction.reply({ embeds: [new EmbedBuilder().setTitle('Top Vouched').setDescription(lines.join('\n')).setColor(0x2DD4BF)] });
    }
  }
};


