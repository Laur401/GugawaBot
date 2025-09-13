import storage from 'node-persist';
import { UserBirthday } from './defs/data-types';

async function createStorage(guildId: string) {
	await storage.init({
		dir: `./storage/test`,
	});
}
async function storeUserList(guildId: string, list: UserBirthday[]) {
	await storage.setItem(guildId, list);
}
async function getUserList(guildId: string) {
	return (await storage.getItem(guildId)) as UserBirthday[];
}
async function addUser(guildId: string, user: UserBirthday) {
	const list = await getUserList(guildId);
	const index = list.findIndex((u) => u.id === user.id);
	if (index === -1) list.push(user);
	else list[index] = user;
}
