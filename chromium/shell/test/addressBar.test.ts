import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Store } from '../../shared/store.ts';
import { keysFor } from '../lib/shortcuts.ts';

test('address bar placement survives a restart without displacing Cmd+D', (t) => {
  let saved = '';
  const persistence = {
    load: () => saved ? JSON.parse(saved) : undefined,
    save: (json: string) => { saved = json; },
  };
  const store = new Store(persistence);
  t.mock.timers.enable({ apis: ['setTimeout'] });

  assert.equal(!!store.state.addressBarTop, false);
  store.setPreferences({ addressBarTop: true });
  assert.equal(store.state.addressBarTop, true);
  t.mock.timers.tick(500);

  const reopened = new Store(persistence);
  assert.equal(reopened.state.addressBarTop, true);
  assert.equal(keysFor(reopened.state, 'toggleAddressBar'), 'CmdOrCtrl+Shift+D');
  assert.equal(keysFor(reopened.state, 'pinTab'), 'CmdOrCtrl+D');

  reopened.setPreferences({ addressBarTop: false });
  assert.equal(reopened.state.addressBarTop, false);
});
