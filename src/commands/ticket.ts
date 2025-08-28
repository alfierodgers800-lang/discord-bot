import { SlashCommandBuilder, ChatInputCommandInteraction, PermissionFlagsBits, ChannelType, CategoryChannel, TextChannel, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ticket')
    .setDescription('Create or manage support tickets')
    .addSubcommand(sc => sc.setName('create').setDescription('Create a new ticket')
      .addStringOption(o => o.setName('reason').setDescription('Reason').setRequired(false))
      .addChannelOption(o => o.setName('category').setDescription('Category to create under').addChannelTypes(ChannelType.GuildCategory).setRequired(false)))
    .addSubcommand(sc => sc.setName('close').setDescription('Close this ticket'))
    .addSubcommand(sc => sc.setName('claim').setDescription('Claim this ticket')),
  async execute(interaction: ChatInputCommandInteraction) {
    const sub = interaction.options.getSubcommand();
    if (sub === 'create') {
      const reason = interaction.options.getString('reason') ?? 'No reason provided';
      const category = interaction.options.getChannel('category') as CategoryChannel | null;
      const name = `ticket-${interaction.user.username.toLowerCase()}`.replace(/[^a-z0-9-]/g, '');
      const channel = await interaction.guild!.channels.create({
        name,
        type: ChannelType.GuildText,
        parent: category?.id,
        permissionOverwrites: [
          { id: interaction.guild!.roles.everyone, deny: [PermissionFlagsBits.ViewChannel] },
          { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] }
        ]
      });
      const embed = new EmbedBuilder().setTitle('New Ticket').setDescription(`Reason: ${reason}`).setColor(0x60A5FA);
      await (channel as TextChannel).send({ content: `<@${interaction.user.id}>`, embeds: [embed] });
      await interaction.reply({ content: `Ticket created: <#${channel.id}>`, ephemeral: true });
    } else if (sub === 'close') {
      if (interaction.channel?.type !== ChannelType.GuildText || !interaction.channel.name.startsWith('ticket-')) return interaction.reply({ content: 'Run in a ticket channel.', ephemeral: true });
      await interaction.reply({ content: 'Closing ticket in 3 seconds...' });
      setTimeout(() => interaction.channel?.delete().catch(() => {}), 3000);
    } else if (sub === 'claim') {
      if (interaction.channel?.type !== ChannelType.GuildText || !interaction.channel.name.startsWith('ticket-')) return interaction.reply({ content: 'Run in a ticket channel.', ephemeral: true });
      await interaction.reply({ content: `${interaction.user} has claimed this ticket.` });
    }
  }
};


