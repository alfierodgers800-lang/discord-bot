import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Create a quick embed')
    .addStringOption(o => o.setName('title').setDescription('Embed title').setRequired(true))
    .addStringOption(o => o.setName('description').setDescription('Embed description').setRequired(true))
    .addStringOption(o => o.setName('color').setDescription('Hex color, e.g. #5865F2').setRequired(false))
    .addStringOption(o => o.setName('image').setDescription('Image URL').setRequired(false)),
  async execute(interaction: ChatInputCommandInteraction) {
    const title = interaction.options.getString('title', true);
    const description = interaction.options.getString('description', true);
    const colorHex = interaction.options.getString('color') ?? '#5865F2';
    const image = interaction.options.getString('image') ?? undefined;

    const color = parseInt(colorHex.replace('#',''), 16);
    const embed = new EmbedBuilder().setTitle(title).setDescription(description).setColor(color);
    if (image) embed.setImage(image);
    await interaction.reply({ embeds: [embed] });
  }
};


