const { createUserInfoEmbed } = require('../../../lib/userInfo');

module.exports = {
	name: 'user-info',
	description: 'Show information about a user.',
	aliases: ['ui', 'whois'],

	async execute(message, client) {
		// With the mention prefix (`@Bot user-info @someone`), the bot's own mention is in the list too.
		const mentioned = message.mentions.users.find((user) => user.id !== client.user.id);
		const user = mentioned ?? message.author;

		// Server details only exist inside a server. A mentioned user who isn't in this one has no member.
		let member = null;
		if (message.inGuild()) {
			member = mentioned ? (message.mentions.members?.get(mentioned.id) ?? null) : message.member;
		}

		const embed = createUserInfoEmbed(client, { user, member, guildId: message.guild?.id });
		await message.reply({ embeds: [embed], allowedMentions: { parse: [] } });
	},
};
