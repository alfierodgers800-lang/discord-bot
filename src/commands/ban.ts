import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits, GuildMember } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a user from the server')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to ban')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the ban')
        .setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  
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
    
    if (!targetMember.bannable) {
      await interaction.reply({ 
        content: '❌ I cannot ban that user. They may have higher permissions than me.', 
        ephemeral: true 
      });
      return;
    }
    
    try {
      await targetMember.ban({ reason: `${reason} - Banned by ${interaction.user.tag}` });
      
      await interaction.reply({ 
        content: `✅ Successfully banned **${targetUser.tag}** for: ${reason}`, 
        ephemeral: true 
      });
    } catch (error) {
      await interaction.reply({ 
        content: '❌ Failed to ban the user. Please check my permissions.', 
        ephemeral: true 
      });
    }
  }
};
