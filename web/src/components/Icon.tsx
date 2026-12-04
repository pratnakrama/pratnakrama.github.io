import { icons, type IconName } from './icons';

export function Icon({ name }: { name: IconName }) {
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}
