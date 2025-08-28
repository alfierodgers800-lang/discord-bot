import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('welcome')
    .setDescription('Set or display welcome message')
    .addSubcommand(subcommand =>
      subcommand
        .setName('set')
        .setDescription('Set the welcome message')
        .addStringOption(option =>
          option.setName('message')
            .setDescription('The welcome message to display')
            .setRequired(true)))
    .addSubcommand(subcommand =>
      subcommand
        .setName('show')
        .setDescription('Show the current welcome message'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  
  async execute(interaction: ChatInputCommandInteraction) {
    const subcommand = interaction.options.getSubcommand();
    
    if (subcommand === 'set') {
      const message = interaction.options.getString('message', true);
      // In a real bot, you'd save this to a database
      await interaction.reply({ 
        content: `✅ Welcome message set to: "${message}"`, 
        ephemeral: true 
      });
    } else if (subcommand === 'show') {
      const embed = new EmbedBuilder()
        .setTitle('🎉 Welcome!')
        .setDescription('Welcome to our server! We hope you enjoy your stay!')
        .setColor('#00FF00')
        .setTimestamp();
      
      await interaction.reply({ embeds: [embed] });
    }
  }
};
