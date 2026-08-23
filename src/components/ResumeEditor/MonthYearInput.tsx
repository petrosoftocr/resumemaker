interface MonthYearInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  ariaLabel?: string;
}

const MONTHS = [
  ['01', 'Jan'], ['02', 'Feb'], ['03', 'Mar'], ['04', 'Apr'], ['05', 'May'], ['06', 'Jun'],
  ['07', 'Jul'], ['08', 'Aug'], ['09', 'Sep'], ['10', 'Oct'], ['11', 'Nov'], ['12', 'Dec'],
] as const;

function parseMonthYear(value: string): { year: string; month: string } {
  const match = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(value || '');
  if (match) return { year: match[1], month: match[2] };

  const textMatch = /^([A-Za-z]{3,9})\s+(\d{4})$/.exec((value || '').trim());
  if (textMatch) {
    const idx = MONTHS.findIndex(([, label]) => textMatch[1].toLowerCase().startsWith(label.toLowerCase()));
    if (idx >= 0) return { year: textMatch[2], month: MONTHS[idx][0] };
  }

  return { year: '', month: '' };
}

export default function MonthYearInput({ value, onChange, disabled = false, ariaLabel = 'Date' }: MonthYearInputProps) {
  const parsed = parseMonthYear(value);
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const years = Array.from({ length: currentYear - 1949 + 6 }, (_, index) => String(currentYear + 5 - index));

  const updateMonth = (month: string) => {
    if (!month) {
      onChange('');
      return;
    }
    const year = parsed.year || String(currentYear);
    onChange(`${year}-${month}`);
  };

  const updateYear = (year: string) => {
    if (!year) {
      onChange('');
      return;
    }
    const month = parsed.month || currentMonth;
    onChange(`${year}-${month}`);
  };

  const selectClass = 'min-w-0 flex-1 appearance-none bg-transparent border border-white/[0.1] rounded-lg px-3 py-3 text-[14px] text-primary focus:outline-none focus:border-white/[0.25] transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  if (disabled) {
    return (
      <div className="w-full border border-white/[0.08] rounded-lg px-4 py-3 text-[14px] text-secondary bg-white/[0.02]" aria-label={`${ariaLabel}: Present`}>
        Present
      </div>
    );
  }

  return (
    <div className="flex gap-2" aria-label={ariaLabel}>
      <select className={selectClass} value={parsed.month} onChange={(e) => updateMonth(e.target.value)}>
        <option value="" className="bg-black">Month</option>
        {MONTHS.map(([value, label]) => <option key={value} value={value} className="bg-black">{label}</option>)}
      </select>
      <select className={selectClass} value={parsed.year} onChange={(e) => updateYear(e.target.value)}>
        <option value="" className="bg-black">Year</option>
        {years.map((year) => <option key={year} value={year} className="bg-black">{year}</option>)}
      </select>
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="px-2 text-[12px] text-muted hover:text-primary transition-colors"
          aria-label={`Clear ${ariaLabel}`}
          title={`Clear ${ariaLabel}`}
        >
          Clear
        </button>
      )}
    </div>
  );
}
