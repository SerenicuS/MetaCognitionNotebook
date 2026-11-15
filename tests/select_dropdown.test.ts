import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  SelectDropdown,
  findBoundaryEnabledIndex,
  findNextEnabledIndex,
  findTypeAheadIndex,
  type SelectDropdownOption,
} from '../src/components/common/SelectDropdown';

const OPTIONS: readonly SelectDropdownOption[] = [
  { value: 'Free Verse', label: 'Free Verse' },
  { value: 'Rhymed Stanzas', label: 'Rhymed Stanzas', disabled: true },
  { value: 'Sonnet', label: 'Sonnet (Petrarchan / Shakespearean)' },
  { value: 'Haiku / Tanka', label: 'Haiku / Tanka' },
  { value: 'Villanelle', label: 'Villanelle' },
];

test('SelectDropdown navigation helpers skip disabled options and wrap cleanly', () => {
  assert.equal(findNextEnabledIndex(OPTIONS, 0, 1), 2);
  assert.equal(findNextEnabledIndex(OPTIONS, 2, -1), 0);
  assert.equal(findNextEnabledIndex(OPTIONS, 4, 1), 0);
  assert.equal(findNextEnabledIndex(OPTIONS, 0, -1), 4);
  assert.equal(findBoundaryEnabledIndex(OPTIONS, false), 0);
  assert.equal(findBoundaryEnabledIndex(OPTIONS, true), 4);
});

test('SelectDropdown type-ahead finds matching enabled option', () => {
  assert.equal(findTypeAheadIndex(OPTIONS, 'son', 0), 2);
  assert.equal(findTypeAheadIndex(OPTIONS, 'v', 0), 4);
  assert.equal(findTypeAheadIndex(OPTIONS, 'rhymed', 0), -1); // disabled
  assert.equal(findTypeAheadIndex(OPTIONS, 'zzz', 0), -1);
});

test('SelectDropdown renders accessible combobox trigger with selected label', () => {
  const html = renderToStaticMarkup(
    React.createElement(SelectDropdown, {
      id: 'poetic-form',
      ariaLabel: 'Poetic Form',
      value: 'Sonnet',
      options: OPTIONS,
      onChange: () => {},
    })
  );
  assert.match(html, /role="combobox"/);
  assert.match(html, /aria-haspopup="listbox"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /aria-controls="poetic-form-listbox"/);
  assert.match(html, /Sonnet \(Petrarchan \/ Shakespearean\)/);
});
