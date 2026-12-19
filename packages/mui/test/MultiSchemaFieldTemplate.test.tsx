import { getTestRegistry } from '@rjsf/core/testing';
import { render } from '@testing-library/react';

import MultiSchemaFieldTemplate from '../src/MultiSchemaFieldTemplate/MultiSchemaFieldTemplate.tsx';

const registry = getTestRegistry({});

describe('MultiSchemaFieldTemplate', () => {
  test("lays out a zero-height copy of the selector's label to give the row its width", () => {
    const Selector = (_props: { label: string }) => <select aria-label='Option' />;
    const { container } = render(
      <MultiSchemaFieldTemplate
        selector={<Selector label='Choose the best possible option' />}
        optionSchemaField={<span>option</span>}
        schema={{}}
        registry={registry}
      />,
    );

    const formControl = container.querySelector('.MuiFormControl-root');
    const measure = [...(formControl?.children ?? [])].find((child) => child.tagName === 'SPAN');
    expect(measure).toHaveTextContent('Choose the best possible option');
    expect(measure).toHaveStyle({
      height: '0px',
      overflow: 'hidden',
      visibility: 'hidden',
      whiteSpace: 'nowrap',
      width: 'max-content',
    });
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
