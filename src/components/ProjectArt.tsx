import { LuCalendarDays, LuCamera, LuCheck, LuClipboardList, LuFrame, LuLayers, LuLeaf, LuMapPin as LuPin, LuSparkles, LuWorkflow } from 'react-icons/lu';
import { SiFigma, SiReact } from 'react-icons/si';

/** Projects that have an illustration for their card. */
const ART = ['employee-saas', 'public-service-mvp', 'pala-mithura', 'all-in-one-app', 'finance-tracker', 'portfolio-design'];
export const hasProjectArt = (slug: string) => ART.includes(slug);

/** Card illustration for each project. */
export function ProjectArt({ slug }: { slug: string }) {
  if (slug === 'employee-saas') return <SaasArt />;
  if (slug === 'public-service-mvp') return <WorkflowArt />;
  if (slug === 'pala-mithura') return <PlantArt />;
  if (slug === 'all-in-one-app') return <BookingArt />;
  if (slug === 'finance-tracker') return <FinanceArt />;
  if (slug === 'portfolio-design') return <FigmaArt />;
  return null;
}

function SaasArt() {
  const bars = [46, 70, 58, 84, 64, 92, 76];
  return (
    <div className="art art--saas" aria-hidden="true">
      <div className="art-window">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>HR Portal</span>
        </div>
        <div className="art-window__body">
          <div className="art-side">
            <b />
            <span />
            <span />
            <span />
          </div>
          <div className="art-main">
            <div className="art-kpis">
              <div>
                <small>Present</small>
                <strong>42</strong>
              </div>
              <div>
                <small>On leave</small>
                <strong>3</strong>
              </div>
            </div>
            <div className="art-chart">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="art-row">
              <span className="art-avatar" />
              <span className="art-line" />
              <span className="art-pill">Approve</span>
            </div>
          </div>
        </div>
      </div>
      <div className="art-phone">
        <span className="art-phone__notch" />
        <LuPin className="art-phone__pin" />
        <small>Check in</small>
        <span className="art-phone__btn" />
      </div>
    </div>
  );
}

function WorkflowArt() {
  const steps = [
    { Icon: LuClipboardList, label: 'Requirements', color: '#a78bfa' },
    { Icon: LuWorkflow, label: 'Process flows', color: '#60a5fa' },
    { Icon: SiFigma, label: 'Figma UI', color: '#f472b6' },
    { Icon: SiReact, label: 'React modules', color: '#22d3ee' },
  ];
  return (
    <div className="art art--flow" aria-hidden="true">
      <div className="art-flow">
        {steps.map(({ Icon, label, color }, i) => (
          <div className="art-step" key={label} style={{ ['--c' as string]: color, animationDelay: `${i * 0.4}s` }}>
            <span className="art-step__icon">
              <Icon />
            </span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <span className="art-flow__tag">MVP · iterative delivery</span>
    </div>
  );
}




function PlantArt() {
  return (
    <div className="art art--green art--phones" aria-hidden="true">
      <div className="ph ph--back">
        <span className="art-phone__notch" />
        <div className="art-scan">
          <LuLeaf />
          <span className="art-scan__line" />
        </div>
        <small>Scanning leaf…</small>
        <span className="art-phone__btn art-phone__btn--green">
          <LuCamera />
        </span>
      </div>
      <div className="ph ph--front">
        <span className="art-phone__notch" />
        <small className="ph__title">AI analysis</small>
        <div className="art-conf">
          <small>Leaf spot</small>
          <span>
            <i style={{ width: '72%' }} />
          </span>
        </div>
        <div className="art-conf">
          <small>Over-watering</small>
          <span>
            <i style={{ width: '44%' }} />
          </span>
        </div>
        <div className="art-conf">
          <small>Nutrient lack</small>
          <span>
            <i style={{ width: '21%' }} />
          </span>
        </div>
        <span className="art-pill ph__pill">
          <LuCheck /> Reviewed
        </span>
      </div>
      <div className="ph-toast">
        <span className="ph-toast__icon">
          <LuLeaf />
        </span>
        <span>
          <b>Pala Mithura</b>
          <small>Your advice is ready</small>
        </span>
      </div>
    </div>
  );
}

function BookingArt() {
  const days = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className="art art--orange" aria-hidden="true">
      <div className="art-window">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>Bookings</span>
        </div>
        <div className="art-window__body">
          <div className="art-side">
            <b className="b-orange" />
            <span />
            <span />
            <span />
          </div>
          <div className="art-main">
            <div className="art-providers">
              <span />
              <span />
              <span />
              <small>3 providers nearby</small>
            </div>
            <div className="art-cal">
              {days.map((d) => (
                <span key={d} className={d === 5 ? 'is-picked' : d === 9 || d === 2 ? 'is-busy' : undefined} />
              ))}
            </div>
            <div className="art-row">
              <LuCalendarDays className="art-row__icon" />
              <span className="art-line" />
              <span className="art-pill art-pill--orange">Confirmed</span>
            </div>
          </div>
        </div>
      </div>
      <div className="art-bot">
        <LuSparkles />
        <span className="art-bot__dots">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

function FinanceArt() {
  const tx: [string, string, boolean][] = [
    ['Salary', '+85,000', true],
    ['Groceries', '−6,200', false],
    ['Transport', '−1,450', false],
    ['Course fee', '−1,400', false],
  ];
  return (
    <div className="art art--purple art--phones" aria-hidden="true">
      <div className="ph ph--back">
        <span className="art-phone__notch" />
        <small className="ph__title">Budget</small>
        <div className="art-ring">
          <span>56%</span>
        </div>
        <small>of monthly budget</small>
        <div className="ph-mini-bars">
          {[50, 72, 40, 86, 60].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="ph ph--front">
        <span className="art-phone__notch" />
        <small className="ph__title">Transactions</small>
        <div className="ph-balance">
          <small>Balance</small>
          <b>331,600</b>
        </div>
        {tx.map(([t, v, inc]) => (
          <div className="ph-tx" key={t}>
            <i className={inc ? 'in' : undefined} />
            <span>{t}</span>
            <em className={inc ? 'in' : undefined}>{v}</em>
          </div>
        ))}
      </div>
      <span className="ph-fab">+</span>
    </div>
  );
}

function FigmaArt() {
  const layers = ['Home', 'About', 'Projects', 'Services', 'Contact'];
  return (
    <div className="art art--pink" aria-hidden="true">
      <div className="art-window">
        <div className="art-window__bar">
          <i />
          <i />
          <i />
          <span>UI-Design-Practice.fig</span>
        </div>
        <div className="art-window__body">
          <div className="art-layers">
            <small>
              <LuLayers /> Layers
            </small>
            {layers.map((l, i) => (
              <span key={l} className={i === 1 ? 'is-on' : undefined}>
                <LuFrame /> {l}
              </span>
            ))}
          </div>
          <div className="art-board">
            <div className="art-wire is-selected">
              <span className="art-wire__img" />
              <span className="art-line" />
              <span className="art-line art-line--short" />
              <span className="art-wire__btn" />
              <i className="h h1" />
              <i className="h h2" />
              <i className="h h3" />
              <i className="h h4" />
            </div>
          </div>
        </div>
      </div>
      <div className="art-tokens">
        <span style={{ background: '#f472b6' }} />
        <span style={{ background: '#a78bfa' }} />
        <span style={{ background: '#60a5fa' }} />
        <span style={{ background: '#e6edf3' }} />
      </div>
    </div>
  );
}
