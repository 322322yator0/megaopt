import {
  WrenchIcon,
  GaugeIcon,
  DeviceMobileIcon,
  ToolboxIcon,
  FlaskIcon,
  LightningIcon,
  PackageIcon
} from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';

const ICONS: Record<string, Icon> = {
  'soldering-iron': WrenchIcon,
  gauge: GaugeIcon,
  phone: DeviceMobileIcon,
  wrench: ToolboxIcon,
  flask: FlaskIcon,
  drill: LightningIcon
};

export function CategoryIcon({
  icon,
  size = 22
}: {
  icon: string | null;
  size?: number;
}) {
  const Component = (icon && ICONS[icon]) || PackageIcon;
  return <Component size={size} weight="duotone" />;
}
