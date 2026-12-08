import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { parseEnvFile } = await import(pathToFileURL(process.argv[2] + '/src/env-profile.mjs').href);
const text = readFileSync(process.argv[3], 'utf8');
console.log('# demo.env (a typical .env, as used with `raytrace env-profile create --from-file`):');
console.log(text.trimEnd());
console.log('\n# values parseEnvFile() hands to the upload (JSON-quoted to show spaces):');
for (const [k, v] of Object.entries(parseEnvFile(text))) console.log(`${k.padEnd(8)} = ${JSON.stringify(v)}`);
