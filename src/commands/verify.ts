import { SlashCommandBuilder, ChatInputCommandInteraction, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, Role } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('verify')
    .setDescription('Post a verification button that assigns a role')
    .addRoleOption(o => o.setName('role').setDescription('Role to assign').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async execute(interaction: ChatInputCommandInteraction) {
    const role = interaction.options.getRole('role', true) as Role;
    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder().setCustomId(`verify:${role.id}`).setStyle(ButtonStyle.Success).setLabel('Verify')
    );
    await interaction.reply({ content: 'Click to verify:', components: [row] });
  }
};


