import { Client, Events, GatewayIntentBits } from 'discord.js';
import { token } from '../config.json';
import { deployCommands } from './deploy-commands';
import { commands } from './commands';

const client = new Client({
	intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

client.once(Events.ClientReady, async (client) => {
	console.log(`Client ready! Logged in as ${client.user.tag}!`);
	const guilds = await client.guilds.fetch();
	for (const [, guild] of guilds) {
		await deployCommands({ guildId: guild.id });
	}
});
client.on(Events.GuildCreate, async (guild) => {
	await deployCommands({ guildId: guild.id });
});
client.on(Events.GuildUpdate, async (guild) => {
	await deployCommands({ guildId: guild.id });
});
client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isCommand()) return;
	console.log('Test1');
	const { commandName } = interaction;
	const command = commands.find((command) => command.name === commandName);
	if (command !== undefined) {
		console.log('Test2');
		command.command.execute(interaction);
	}
});
client.login(token);
