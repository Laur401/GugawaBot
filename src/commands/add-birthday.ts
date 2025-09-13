import { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js';
import { DiscordCommand } from '../defs/data-types';
import { daysInMonth, isBetweenValues } from '../defs/helper-functions';

const name = 'add-birthday';
export default {
	name,
	command: {
		data: new SlashCommandBuilder()
			.setName(name)
			.setDescription('Adds your birthday!')
			.addStringOption((option) =>
				option
					.setName('date')
					.setDescription('Your birth date')
					.setRequired(true),
			),
		execute: async (interaction: ChatInputCommandInteraction) => {
			console.log(interaction.options.getString('date'));
			const dateInput = interaction.options.getString('date') ?? '';
			if (!dateValidation(dateInput)) {
				await interaction.reply('Invalid date! Try again.');
				return;
			}
			await interaction.reply('Hello!');
		},
	},
} as DiscordCommand;

function dateValidation(date: string) {
	const numbers = date.split('-').map((val) => Number(val));
	const isAnyNaN = numbers.some((number) => isNaN(number));
	if (isAnyNaN) return false;
	if (numbers.length < 2 || numbers.length > 3) return false;
	const [month, day] = numbers.slice(-2);
	return (
		isBetweenValues(month, 0, 12) && isBetweenValues(day, 0, daysInMonth(month))
	);
}
