import { useResume } from '../../../hooks/useResume';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

export default function PersonalInfo() {
  const { resume, dispatch } = useResume();
  const { personal } = resume;

  const update = (field: string, value: string) => {
    dispatch({ type: 'UPDATE_PERSONAL', payload: { [field]: value } });
  };

  return (
    <div>
      <h2 className="text-muted text-[11px] tracking-[0.15em] uppercase mb-6">Personal Information</h2>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              className={inputClass}
              placeholder="Alex Chen"
              value={personal.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Professional Title</label>
            <input
              type="text"
              className={inputClass}
              placeholder="Senior Software Engineer"
              value={personal.title}
              onChange={(e) => update('title', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              className={inputClass}
              placeholder="alex@example.com"
              value={personal.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              type="tel"
              className={inputClass}
              placeholder="+1 (555) 000-0000"
              value={personal.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Location</label>
          <input
            type="text"
            className={inputClass}
            placeholder="San Francisco, CA"
            value={personal.location}
            onChange={(e) => update('location', e.target.value)}
          />
        </div>

        <div className="border-t border-white/[0.06] pt-5">
          <p className="text-muted text-[12px] mb-4">Online Presence</p>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Website</label>
              <input
                type="url"
                className={inputClass}
                placeholder="https://yourwebsite.com"
                value={personal.website}
                onChange={(e) => update('website', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn</label>
              <input
                type="text"
                className={inputClass}
                placeholder="linkedin.com/in/username"
                value={personal.linkedin}
                onChange={(e) => update('linkedin', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub</label>
              <input
                type="text"
                className={inputClass}
                placeholder="github.com/username"
                value={personal.github}
                onChange={(e) => update('github', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Portfolio</label>
              <input
                type="text"
                className={inputClass}
                placeholder="portfolio.com"
                value={personal.portfolio}
                onChange={(e) => update('portfolio', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
