import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Delete multiple messages')
    .addIntegerOption(option =>
      option.setName('amount')
        .setDescription('Number of messages to delete (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const amount = interaction.options.getInteger('amount', true);
    
    try {
      const messages = await interaction.channel?.bulkDelete(amount, true);
      
      if (messages && messages.size > 0) {
        await interaction.reply({ 
          content: `✅ Deleted ${messages.size} messages!`, 
          ephemeral: true 
        });
        
        // Delete the confirmation message after 3 seconds
        setTimeout(async () => {
          try {
            await interaction.deleteReply();
          } catch {}
        }, 3000);
      } else {
        await interaction.reply({ 
          content: '❌ No messages were deleted.', 
          ephemeral: true 
        });
      }
    } catch (error) {
      await interaction.reply({ 
        content: '❌ Failed to delete messages. Make sure they are not older than 14 days.', 
        ephemeral: true 
      });
    }
  }
};
