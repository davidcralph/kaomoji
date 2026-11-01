import { Injector, types } from 'replugged';

import { buildKaomoji, commandInfo } from '../../src/core';

const { ApplicationCommandOptionType } = types;
const inject = new Injector();

export function start(): void {
  inject.utils.registerSlashCommand({
    name: commandInfo.name,
    description: commandInfo.description,
    usage: '/kaomoji emotion:joy [message] [index]',
    options: [
      {
        name: 'emotion',
        description: commandInfo.emotionDescription,
        type: ApplicationCommandOptionType.String,
        required: true,
      },
      {
        name: 'message',
        description: commandInfo.messageDescription,
        type: ApplicationCommandOptionType.String,
        required: false,
      },
      {
        name: 'index',
        description: commandInfo.indexDescription,
        type: ApplicationCommandOptionType.Integer,
        required: false,
      },
    ],
    // Replugged's executor/execute union stops TS from inferring this parameter.
    executor: (interaction: { options: Array<{ name: string; value?: unknown }> }) => {
      const get = (name: string): unknown =>
        interaction.options.find((o) => o.name === name)?.value;
      const result = buildKaomoji(
        (get('emotion') as string | undefined) ?? '',
        get('message') as string | undefined,
        get('index') as number | undefined,
      );
      return result.ok
        ? { send: true, result: result.content }
        : { send: false, result: result.error };
    },
  });
}

export function stop(): void {
  inject.uninjectAll();
}
