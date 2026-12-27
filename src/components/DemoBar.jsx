import { Link, useLocation } from 'react-router-dom';
import { DEMO_LABELS, WHATSAPP_URL } from '../config/siteConfig';
import { usePreferences } from '../context/PreferencesContext';

export default function DemoBar() {
  const { pathname } = useLocation();
  const { t } = usePreferences();
  const activeDemo = DEMO_LABELS[pathname];

  if (!activeDemo) return null;

  return (
    <div
      className="sticky top-0 z-50 w-full border-b border-[#262624] bg-[#111110] text-[#E5E3DD] transition-colors duration-200"
      role="region"
      aria-label="Demo navigation"
    >
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group inline-flex shrink-0 items-center text-xs font-normal tracking-wide whitespace-nowrap text-[#D4D2CC] transition-colors duration-200 hover:text-[#F4F2EC]"
        >
          <span className="sm:hidden">{t.demoBar.backShort}</span>
          <span className="hidden sm:inline">{t.demoBar.back}</span>
        </Link>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center text-xs font-normal tracking-wide whitespace-nowrap text-[#E5E3DD] underline decoration-[#54524C] underline-offset-4 transition-colors duration-200 hover:text-[#F4F2EC] hover:decoration-[#F4F2EC]"
        >
          <span className="sm:hidden">{t.demoBar.ctaShort}</span>
          <span className="hidden sm:inline">{t.demoBar.cta}</span>
        </a>
      </div>
    </div>
  );
}
