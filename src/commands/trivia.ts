import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';

const QUESTIONS = [
  { q: 'What year did Discord launch?', a: ['2015'] },
  { q: 'What is the max file size for a single upload for Nitro Basic? (in MB)', a: ['50','50mb','50 mb'] },
  { q: 'Who created JavaScript? (surname)', a: ['eich','brendan eich','brendan'] }
];

export default {
  data: new SlashCommandBuilder()
    .setName('trivia')
    .setDescription('Start a quick trivia question'),
  async execute(interaction: ChatInputCommandInteraction) {
    const item = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
    await interaction.reply(`Trivia: ${item.q} (10s)`);
    const filter = (m: any) => !m.author.bot && m.channelId === interaction.channelId;
    const collector = interaction.channel?.createMessageCollector({ filter, time: 10000 });
    collector?.on('collect', (m) => {
      if (item.a.includes(m.content.trim().toLowerCase())) {
        interaction.followUp(`Correct, ${m.author}!`);
        collector.stop('answered');
      }
    });
    collector?.on('end', (_, r) => {
      if (r !== 'answered') interaction.followUp('Time! No correct answers.');
    });
  }
};


