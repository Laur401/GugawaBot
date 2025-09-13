import { BaseInteraction, SlashCommandBuilder } from 'discord.js';

export interface UserBirthday {
	id: string;
	birthDate: Date;
}

export type DiscordCommand = {
	name: string;
	command: {
		data: SlashCommandBuilder;
		execute: (interaction: BaseInteraction) => Promise<void>;
	};
};
