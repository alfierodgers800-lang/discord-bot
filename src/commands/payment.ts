import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import Database from 'better-sqlite3';

const db = new Database('data.db');
db.prepare('CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY, userId TEXT, amount REAL, method TEXT, note TEXT, createdAt INTEGER)').run();

export default {
  data: new SlashCommandBuilder()
    .setName('payment')
    .setDescription('Record or view payments')
    .addSubcommand(sc => sc.setName('log').setDescription('Log a payment')
      .addUserOption(o => o.setName('user').setDescription('Paying user').setRequired(true))
      .addNumberOption(o => o.setName('amount').setDescription('Amount').setRequired(true))
      .addStringOption(o => o.setName('method').setDescription('Payment method').setRequired(true))
      .addStringOption(o => o.setName('note').setDescription('Note').setRequired(false)))
    .addSubcommand(sc => sc.setName('recent').setDescription('Show recent payments')),
  async execute(interaction: ChatInputCommandInteraction) {
    const sub = interaction.options.getSubcommand();
    if (sub === 'log') {
      const user = interaction.options.getUser('user', true);
      const amount = interaction.options.getNumber('amount', true);
      const method = interaction.options.getString('method', true);
      const note = interaction.options.getString('note') ?? '';
      db.prepare('INSERT INTO payments (userId, amount, method, note, createdAt) VALUES (?, ?, ?, ?, ?)')
        .run(user.id, amount, method, note, Date.now());
      const embed = new EmbedBuilder().setTitle('Payment Logged').setDescription(`${user.tag} paid ${amount} via ${method}\n${note}`).setColor(0x22C55E);
      await interaction.reply({ embeds: [embed] });
    } else if (sub === 'recent') {
      const rows = db.prepare('SELECT * FROM payments ORDER BY createdAt DESC LIMIT 10').all() as any[];
      const desc = rows.map(r => `• <@${r.userId}> ${r.amount} via ${r.method} - ${new Date(r.createdAt).toLocaleString()}`).join('\n');
      await interaction.reply({ embeds: [new EmbedBuilder().setTitle('Recent Payments').setDescription(desc || 'No payments').setColor(0x22C55E)] });
    }
  }
};


