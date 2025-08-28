import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show available commands'),
  async execute(interaction: ChatInputCommandInteraction) {
    const embed = new EmbedBuilder()
      .setTitle('🚀 Advanced Discord Bot - All Commands')
      .setDescription('Your bot now has **ALL** the advanced features!')
      .addFields(
        { name: '🛡️ **Moderation**', value: '`/ban`, `/kick`, `/purge`', inline: false },
        { name: '📊 **Information**', value: '`/serverinfo`, `/userinfo`, `/info`', inline: false },
        { name: '🎨 **Utility**', value: '`/embed`, `/welcome`, `/hello`', inline: false },
        { name: '🎮 **ARK Features**', value: '`/arkpop`, `/ticket`, `/verify`', inline: false },
        { name: '💰 **Shop System**', value: '`/payment`, `/vouch`, `/giveaway`', inline: false },
        { name: '🎯 **Fun**', value: '`/poll`, `/suggest`, `/trivia`, `/ping`', inline: false }
      )
      .setColor(0xFF6B35)
      .setFooter({ text: 'Advanced Discord Bot with Full Feature Set' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};


