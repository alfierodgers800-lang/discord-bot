import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';

const numberEmoji = ['1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣'];

export default {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Create a poll with up to 9 options')
    .addStringOption(o => o.setName('question').setDescription('Poll question').setRequired(true))
    .addStringOption(o => o.setName('options').setDescription('Comma-separated options').setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    const question = interaction.options.getString('question', true);
    const options = interaction.options.getString('options', true).split(',').map(s => s.trim()).filter(Boolean).slice(0, 9);
    if (options.length < 2) return interaction.reply({ content: 'Provide at least 2 options.', ephemeral: true });

    const embed = new EmbedBuilder()
      .setTitle('Poll')
      .setDescription(`**${question}**\n\n${options.map((o, i) => `${numberEmoji[i]} ${o}`).join('\n')}`)
      .setColor(0x00AE86);
    const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
    for (let i = 0; i < options.length; i++) {
      await msg.react(numberEmoji[i] as any);
    }
  }
};


