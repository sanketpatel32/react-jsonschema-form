import { getTestRegistry } from '@rjsf/core/testing';
import { render } from '@testing-library/react';

import MultiSchemaFieldTemplate from '../src/MultiSchemaFieldTemplate/MultiSchemaFieldTemplate.tsx';
import SelectWidget from '../src/SelectWidget/index.ts';

const registry = getTestRegistry({});

describe('MultiSchemaFieldTemplate', () => {
  test("lays out a zero-height copy of the selector's label to give the row its width", () => {
    const { container } = render(
      <MultiSchemaFieldTemplate
        selector={
          <SelectWidget
            id='selector'
            name='selector'
            schema={{ type: 'number' }}
            registry={registry}
            label='Choose the best possible option'
            required
            value={0}
            options={{ enumOptions: [{ label: 'Option A', value: 0 }] }}
            onChange={vi.fn()}
            onBlur={vi.fn()}
            onFocus={vi.fn()}
          />
        }
        optionSchemaField={<span>option</span>}
        schema={{}}
        registry={registry}
      />,
    );

    const formControl = container.querySelector('.MuiTextField-root');
    expect(formControl).toHaveAttribute('data-rjsf-select-label', 'Choose the best possible option\u2009*');
    const measure = formControl && getComputedStyle(formControl, '::after');
    expect(measure?.height).toBe('0px');
    expect(measure?.overflow).toBe('hidden');
    expect(measure?.visibility).toBe('hidden');
    expect(measure?.whiteSpace).toBe('nowrap');
    expect(measure?.width).toBe('max-content');
  });

  // `MultiSchemaField` gives it no selector while an optional field has no data yet (#5401)
  test.each([
    ['a row for the selector it is given', <select key='selector' aria-label='Option' />, 2],
    ['no row for a selector it is not given', undefined, 1],
  ])('lays out %s', (_, selector, rows) => {
    const { container } = render(
      <MultiSchemaFieldTemplate
        selector={selector}
        optionSchemaField={<span>option</span>}
        schema={{}}
        registry={registry}
      />,
    );

    expect(container.firstElementChild?.children).toHaveLength(rows);
    expect(container.firstElementChild?.lastElementChild).toHaveTextContent('option');
  });
});
