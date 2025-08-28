import { SlashCommandBuilder, ChatInputCommandInteraction, ChannelType, EmbedBuilder, TextChannel } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('suggest')
    .setDescription('Submit a suggestion to the suggestions channel')
    .addStringOption(o => o.setName('text').setDescription('Your suggestion').setRequired(true))
    .addChannelOption(o => o.setName('channel').setDescription('Suggestions channel').addChannelTypes(ChannelType.GuildText).setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    const text = interaction.options.getString('text', true);
    const channel = interaction.options.getChannel('channel', true) as TextChannel;
    const embed = new EmbedBuilder().setTitle('New Suggestion').setDescription(text).setColor(0xFFD166).setFooter({ text: `By ${interaction.user.tag}` });
    const msg = await channel.send({ embeds: [embed] });
    await msg.react('👍');
    await msg.react('👎');
    await interaction.reply({ content: 'Suggestion submitted!', ephemeral: true });
  }
};


