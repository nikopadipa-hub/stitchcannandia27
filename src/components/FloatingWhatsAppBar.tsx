import { MaterialIcon } from './MaterialIcon';
import { buildWhatsAppUrl } from '../data/catalog';

interface FloatingWhatsAppBarProps {
  label: string;
  sublabel: string;
  message: string;
}

export function FloatingWhatsAppBar({ label, sublabel, message }: FloatingWhatsAppBarProps) {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-20 px-page-margin pointer-events-none">
      <div className="max-w-5xl mx-auto flex justify-center">
        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto w-full max-w-md flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary shadow-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <div className="flex items-center gap-gutter-sm min-w-0">
            <MaterialIcon name="chat" className="text-[22px] shrink-0" />
            <div className="flex flex-col text-left min-w-0">
              <span className="font-label text-label-lg leading-tight truncate">{label}</span>
              <span className="font-label text-label-sm opacity-90 truncate">{sublabel}</span>
            </div>
          </div>
          <MaterialIcon name="arrow_forward" className="text-[20px] shrink-0" />
        </a>
      </div>
    </div>
  );
}
