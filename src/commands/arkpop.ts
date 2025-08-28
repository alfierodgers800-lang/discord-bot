import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import fetch from 'node-fetch';

// Uses BattleMetrics public API: requires server ID input
export default {
  data: new SlashCommandBuilder()
    .setName('arkpop')
    .setDescription('Check ARK server population via BattleMetrics')
    .addStringOption(o => o.setName('server_id').setDescription('BattleMetrics server ID').setRequired(true)),
  async execute(interaction: ChatInputCommandInteraction) {
    const id = interaction.options.getString('server_id', true);
    const res = await fetch(`https://api.battlemetrics.com/servers/${id}`);
    if (!res.ok) return interaction.reply({ content: 'Failed to fetch server info.', ephemeral: true });
    const data = await res.json();
    const attr = data?.data?.attributes;
    const name = attr?.name ?? 'Unknown';
    const players = attr?.players ?? 0;
    const maxPlayers = attr?.maxPlayers ?? 0;
    const status = attr?.status ?? 'unknown';
    const embed = new EmbedBuilder().setTitle('ARK Server Population').setDescription(`${name}\nStatus: ${status}\nPlayers: ${players}/${maxPlayers}`).setColor(0x22D3EE);
    await interaction.reply({ embeds: [embed] });
  }
};


