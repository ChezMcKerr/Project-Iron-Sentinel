import NewSessionWidget from './NewSessionWidget';
import type { NewSessionWidgetProps } from './NewSessionWidget';

interface AppProps {
  className?: string;
}

export default function App({className=''}: AppProps) {
  return (
    <div className="text-base font-roboto">
      <NewSessionWidget className="text-black"/>
    </div>
  );
}