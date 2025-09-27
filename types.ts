import type { ReactNode } from 'react';

export enum ButtonType {
  NUMBER,
  OPERATOR,
  SCIENTIFIC,
  CONTROL,
  MEMORY,
  EQUAL,
  SHIFT,
  SPECIAL
}

export interface ButtonConfig {
  label: string | ReactNode;
  value: string;
  type: ButtonType;
  shiftLabel?: string | ReactNode;
  shiftValue?: string;
  className?: string;
  span?: `col-span-${number}`;
}
