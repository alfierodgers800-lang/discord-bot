import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, Guild } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Get information about the server'),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const guild = interaction.guild as Guild;
    
    const embed = new EmbedBuilder()
      .setTitle(`📊 ${guild.name} Server Information`)
      .setThumbnail(guild.iconURL() || '')
      .setColor('#0099FF')
      .addFields(
        { name: '👑 Owner', value: `<@${guild.ownerId}>`, inline: true },
        { name: '📅 Created', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
        { name: '👥 Members', value: `${guild.memberCount}`, inline: true },
        { name: '💬 Channels', value: `${guild.channels.cache.size}`, inline: true },
        { name: '🎭 Roles', value: `${guild.roles.cache.size}`, inline: true },
        { name: '🚀 Boost Level', value: `${guild.premiumTier}`, inline: true },
        { name: '🔒 Verification', value: `${guild.verificationLevel}`, inline: true },
        { name: '🌍 Region', value: guild.preferredLocale || 'Unknown', inline: true }
      )
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
