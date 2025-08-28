import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Greet the bot!'),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const embed = new EmbedBuilder()
      .setTitle('👋 Hello there!')
      .setDescription(`Hey **${interaction.user.username}**! Welcome to the server!`)
      .setColor('#FF69B4')
      .setThumbnail(interaction.user.displayAvatarURL())
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
