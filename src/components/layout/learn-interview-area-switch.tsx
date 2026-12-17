import { Link, useMatch } from 'react-router-dom';
import { useT } from '@/lib/ui-strings';

// Learn | Interview segmented switch. Plain links — switching area never writes to the Learn store.
export function LearnInterviewAreaSwitch({ compact = false }: { compact?: boolean }) {
  const inInterview = useMatch('/interview/*') !== null;
  const { t } = useT();
  const options = [
    { to: '/', label: t('areaLearn'), active: !inInterview },
    { to: '/interview', label: t('areaInterview'), active: inInterview },
  ];
  return (
    <div className="inline-flex shrink-0 rounded-btn bg-bg-panel p-0.5 font-sans">
      {options.map((o) => (
        <Link
          key={o.to}
          to={o.to}
          aria-current={o.active ? 'page' : undefined}
          className={
            'rounded-[6px] border border-transparent transition-colors duration-150 ' +
            (compact ? 'px-2 py-1 text-[12.5px] ' : 'px-3 py-1 text-[13px] ') +
            (o.active ? 'seg-active' : 'text-text-muted hover:text-text-primary')
          }
        >
          {o.label}
        </Link>
      ))}
    </div>
  );
}
