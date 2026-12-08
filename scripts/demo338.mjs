import { pathToFileURL } from 'node:url';
const { recapOutline } = await import(pathToFileURL(process.argv[2] + '/proxy/run-recap.mjs').href);
const results = [
  ['Claude Code Bash, failed', { call_id: 'cc-fail', is_error: true, output: 'Exit code 1\nFAIL test/x.test.js' }],
  ['Codex legacy shell, exit 2', { call_id: 'legacy-fail', output: JSON.stringify({ output: 'make: *** Error 2', metadata: { exit_code: 2 } }) }],
  ['`cat build.log`, exit 0', { call_id: 'log-ok', output: 'step 3... Process exited with code 1 (retrying)\nall good' }],
  ['Codex runner header, exit 0', { call_id: 'codex-ok', output: 'Wall time: 0.2 seconds\nProcess exited with code 0\nOutput:\nerror: none found' }],
];
const outline = recapOutline({
  title: 'Run the tests',
  events: results.map(([, raw]) => ({ title: 'Tool result: Bash', raw: JSON.stringify(raw) })),
  callVerifications: results.map(([, { call_id }]) => ({ call_id, exchange_id: 'ex-1', name: 'Bash', proposed: 'npm test' })),
});
console.log('# recapOutline(trace).steps[i].agent_was_told.state  (what the observer is told)');
outline.steps.forEach((step, i) => console.log(`${results[i][0].padEnd(30)} -> ${step.agent_was_told.state}`));
