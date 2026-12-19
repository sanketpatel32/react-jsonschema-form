'use client';

import { createContext } from 'react';

/** Whether a select is a multi-schema field's option selector, whose width has to fit the label it draws */
const MeasureSelectLabelContext = createContext(false);

export default MeasureSelectLabelContext;
