import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits, GuildMember } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a user from the server')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to kick')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the kick')
        .setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const targetUser = interaction.options.getUser('user', true);
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const targetMember = interaction.guild?.members.cache.get(targetUser.id) as GuildMember;
    
    if (!targetMember) {
      await interaction.reply({ 
        content: '❌ That user is not a member of this server.', 
        ephemeral: true 
      });
      return;
    }
    
    if (!targetMember.kickable) {
      await interaction.reply({ 
        content: '❌ I cannot kick that user. They may have higher permissions than me.', 
        ephemeral: true 
      });
      return;
    }
    
    try {
      await targetMember.kick(`${reason} - Kicked by ${interaction.user.tag}`);
      
      await interaction.reply({ 
        content: `✅ Successfully kicked **${targetUser.tag}** for: ${reason}`, 
        ephemeral: true 
      });
    } catch (error) {
      await interaction.reply({ 
        content: '❌ Failed to kick the user. Please check my permissions.', 
        ephemeral: true 
      });
    }
  }
};
