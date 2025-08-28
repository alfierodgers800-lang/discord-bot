import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import ms from 'ms';

export default {
  data: new SlashCommandBuilder()
    .setName('giveaway')
    .setDescription('Start a quick giveaway')
    .addStringOption(o => o.setName('prize').setDescription('Prize').setRequired(true))
    .addStringOption(o => o.setName('duration').setDescription('Duration (e.g., 10m, 2h)').setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    const prize = interaction.options.getString('prize', true);
    const duration = interaction.options.getString('duration', true);
    const msDuration = ms(duration);
    if (!msDuration || msDuration < 5000) return interaction.reply({ content: 'Invalid duration.', ephemeral: true });
    const end = Date.now() + msDuration;
    const embed = new EmbedBuilder().setTitle('🎉 Giveaway!').setDescription(`Prize: **${prize}**\nEnds <t:${Math.floor(end/1000)}:R>\nReact with 🎉 to enter!`).setColor(0xF59E0B);
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
    await msg.react('🎉');
    setTimeout(async () => {
      const refreshed = await msg.fetch();
      const reaction = refreshed.reactions.cache.get('🎉');
      const users = await reaction?.users.fetch();
      const entrants = users?.filter(u => !u.bot).map(u => u.id) ?? [];
      if (!entrants.length) return refreshed.reply('No valid entrants.');
      const winner = entrants[Math.floor(Math.random() * entrants.length)];
      await refreshed.reply(`Winner: <@${winner}>! Prize: ${prize}`);
    }, msDuration);
  }
};


