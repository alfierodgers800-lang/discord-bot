import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Get information about the bot'),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const embed = new EmbedBuilder()
      .setTitle('🤖 Bot Information')
      .setDescription('Advanced Discord Bot with ARK Management & Shop Features')
      .setColor('#0099FF')
      .addFields(
        { name: '📊 Version', value: '1.0.0', inline: true },
        { name: '👨‍💻 Developer', value: 'Your Name', inline: true },
        { name: '🏓 Latency', value: `${Date.now() - interaction.createdTimestamp}ms`, inline: true },
        { name: '📅 Uptime', value: `<t:${Math.floor((Date.now() - (process.uptime() * 1000)) / 1000)}:R>`, inline: true },
        { name: '💾 Memory', value: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`, inline: true },
        { name: '🔄 Node.js', value: process.version, inline: true }
      )
      .setFooter({ text: 'Advanced Discord Bot' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
