import { isValidElement } from 'react';
import Box from '@mui/material/Box';
import type { BoxProps } from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import type { FormControlProps } from '@mui/material/FormControl';
import { getUiOptions, templateMarksRequired, widgetDrawsLabel } from '@rjsf/utils';
import type {
  FormContextType,
  GenericObjectType,
  MultiSchemaFieldTemplateProps,
  RJSFSchema,
  StrictRJSFSchema,
  WidgetProps,
} from '@rjsf/utils';

import SelectWidget from '../SelectWidget/index.ts';
import { computeSxProps, getMuiProps } from '../util.ts';

/** Properties available for the `rjsfSlotProps` target of the MultiSchemaFieldTemplate. */
export interface MultiSchemaFieldTemplateMuiProps extends GenericObjectType {
  /** RJSF-specific slot props for targeting child elements of the MultiSchemaFieldTemplate. */
  rjsfSlotProps?: {
    /** Props applied to the wrapper `Box` container. */
    multiBox?: BoxProps;
    /** Props applied to the MUI `FormControl` wrapping the selector. */
    multiFormControl?: FormControlProps;
  };
}

export default function MultiSchemaFieldTemplate<
  T = unknown,
  S extends StrictRJSFSchema = RJSFSchema,
  F extends FormContextType = FormContextType,
>(props: MultiSchemaFieldTemplateProps<T, S, F>) {
  const { optionSchemaField, selector, uiSchema, registry } = props;

  const uiOptions = getUiOptions<T, S, F>(uiSchema, registry.globalUiOptions);
  const { rjsfSlotProps: muiSlotProps } = getMuiProps<T, S, F, MultiSchemaFieldTemplateMuiProps>(uiOptions);
  const selectorProps =
    isValidElement<Pick<WidgetProps, 'label' | 'hideLabel' | 'presentation' | 'required'>>(selector) &&
    selector.type === SelectWidget
      ? selector.props
      : undefined;
  const labelMeasure =
    selectorProps && widgetDrawsLabel(selectorProps) && selectorProps.label ? selectorProps.label : undefined;
  const requiredMeasure = selectorProps && templateMarksRequired(selectorProps);

  return (
    <Box sx={{ mb: 2 }} {...muiSlotProps?.multiBox}>
      {/* No row is laid out for a selector the field doesn't render, as while an optional field has no data (#5401) */}
      {selector ? (
        <FormControl
          fullWidth
          {...muiSlotProps?.multiFormControl}
          data-label={labelMeasure ? `${labelMeasure}${requiredMeasure ? '\u2009*' : ''}` : undefined}
          sx={computeSxProps<FormControlProps>(
            {
              mb: 2,
              // MUI sizes a select from its options, while its absolutely positioned label adds no intrinsic width. This
              // zero-height pseudo flex item gives the column that width without adding an element or changing its height.
              ...(labelMeasure && {
                '&::after': {
                  boxSizing: 'content-box',
                  content: 'attr(data-label)',
                  flexShrink: 0,
                  height: 0,
                  overflow: 'hidden',
                  px: 2,
                  typography: 'body1',
                  visibility: 'hidden',
                  whiteSpace: 'nowrap',
                  width: 'max-content',
                },
              }),
            },
            muiSlotProps?.multiFormControl,
          )}
        >
          {selector}
        </FormControl>
      ) : null}
      {optionSchemaField}
    </Box>
  );
}
