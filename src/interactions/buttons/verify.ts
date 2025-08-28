import { ButtonInteraction, GuildMember } from 'discord.js';

export default async function handleVerifyButton(interaction: ButtonInteraction) {
  const [, roleId] = interaction.customId.split(':');
  const member = interaction.member as GuildMember;
  if (!member.manageable) return interaction.reply({ content: 'Cannot modify this member.', ephemeral: true });
  const role = interaction.guild?.roles.cache.get(roleId);
  if (!role) return interaction.reply({ content: 'Role not found.', ephemeral: true });
  if (member.roles.cache.has(roleId)) {
    return interaction.reply({ content: 'You are already verified.', ephemeral: true });
  }
  await member.roles.add(roleId);
  await interaction.reply({ content: `Verified! Role ${role.name} assigned.`, ephemeral: true });
}


