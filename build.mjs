import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
rmSync('dist', { recursive: true, force: true });

// BetterDiscord
await build({
  entryPoints: ['betterdiscord/index.js'],
  outfile: 'dist/Kaomoji.plugin.js',
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  charset: 'utf8',
  banner: {
    js: [
      '/**',
      ' * @name Kaomoji',
      ' * @author davidcralph',
      ' * @description Append kaomoji to your messages with /kaomoji',
      ` * @version ${version}`,
      ' * @source https://github.com/davidcralph/kaomoji',
      ' */',
    ].join('\n'),
  },
});

// Vencord
const vencordDir = 'dist/vencord/kaomoji';
mkdirSync(vencordDir, { recursive: true });
copyFileSync('vencord/index.ts', `${vencordDir}/index.ts`);
copyFileSync('src/core.ts', `${vencordDir}/core.ts`);
copyFileSync('src/emotes.json', `${vencordDir}/emotes.json`);

console.log('Built dist/Kaomoji.plugin.js and dist/vencord/kaomoji/');
