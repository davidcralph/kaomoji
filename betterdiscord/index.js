// Kaomoji for BetterDiscord. Bundled to dist/Kaomoji.plugin.js by `bun run build`.
const { buildKaomoji, commandInfo } = require('../src/core.ts');

module.exports = class Kaomoji {
  constructor(meta) {
    this.meta = meta;
  }

  start() {
    const api = new BdApi(this.meta.name);
    const { OptionTypes } = api.Commands.Types;
    const MessageActions = api.Webpack.getByKeys('sendMessage', 'editMessage');

    api.Commands.register({
      id: commandInfo.name,
      name: commandInfo.name,
      description: commandInfo.description,
      options: [
        {
          name: 'emotion',
          description: commandInfo.emotionDescription,
          type: OptionTypes.STRING,
          required: true,
        },
        {
          name: 'message',
          description: commandInfo.messageDescription,
          type: OptionTypes.STRING,
          required: false,
        },
        {
          name: 'index',
          description: commandInfo.indexDescription,
          type: OptionTypes.INTEGER,
          required: false,
        },
      ],
      execute: (options, { channel }) => {
        const get = (name) => options.find((o) => o.name === name)?.value;
        const result = buildKaomoji(get('emotion') ?? '', get('message'), get('index'));

        if (!result.ok) return { content: result.error };

        MessageActions.sendMessage(channel.id, {
          content: result.content,
          invalidEmojis: [],
          tts: false,
          validNonShortcutEmojis: [],
        });
      },
    });
  }

  stop() {
    new BdApi(this.meta.name).Commands.unregisterAll();
  }
};
