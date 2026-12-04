import alertTriangle from '@tabler/icons/outline/alert-triangle.svg?raw';
import helpCircle from '@tabler/icons/outline/help-circle.svg?raw';
import fileText from '@tabler/icons/outline/file-text.svg?raw';
import copy from '@tabler/icons/outline/copy.svg?raw';
import check from '@tabler/icons/outline/check.svg?raw';
import circleCheck from '@tabler/icons/outline/circle-check.svg?raw';
import infoCircle from '@tabler/icons/outline/info-circle.svg?raw';
import clock from '@tabler/icons/outline/clock.svg?raw';
import printer from '@tabler/icons/outline/printer.svg?raw';
import adjustments from '@tabler/icons/outline/adjustments-horizontal.svg?raw';
import arrowRight from '@tabler/icons/outline/arrow-right.svg?raw';
import externalLink from '@tabler/icons/outline/external-link.svg?raw';
import x from '@tabler/icons/outline/x.svg?raw';
import refresh from '@tabler/icons/outline/refresh.svg?raw';
import chevronDown from '@tabler/icons/outline/chevron-down.svg?raw';
import ban from '@tabler/icons/outline/ban.svg?raw';
import pencil from '@tabler/icons/outline/pencil.svg?raw';
import mail from '@tabler/icons/outline/mail.svg?raw';

const raw = {
  alertTriangle,
  helpCircle,
  fileText,
  copy,
  check,
  circleCheck,
  infoCircle,
  clock,
  printer,
  adjustments,
  arrowRight,
  externalLink,
  x,
  refresh,
  chevronDown,
  ban,
  pencil,
  mail,
};

export type IconName = keyof typeof raw;

/** Strip fixed size and class so CSS controls the icon. */
export const icons = Object.fromEntries(
  Object.entries(raw).map(([k, svg]) => [
    k,
    svg
      .replace(/\s(width|height|class)="[^"]*"/g, '')
      .replace('<svg', '<svg class="icon" aria-hidden="true" focusable="false"'),
  ]),
) as Record<IconName, string>;
