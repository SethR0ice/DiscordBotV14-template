const { createUserInfoEmbed } = require('../../../lib/userInfo');

// A user mention as typed: <@id>, or <@!id> from older clients.
const USER_MENTION = /^<@!?(\d{17,20})>$/;

module.exports = {
	name: 'user-info',
	description: 'Show information about a user.',
	aliases: ['ui', 'whois'],

	async execute(message, client, args) {
		// Read the user from the arguments, not just message.mentions: a reply also adds the replied-to author there.
		const mentionedId = args[0]?.match(USER_MENTION)?.[1];
		const mentioned = mentionedId ? message.mentions.users.get(mentionedId) : undefined;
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
