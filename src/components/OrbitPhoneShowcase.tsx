import { useState } from 'react';
import {
  Activity,
  Bell,
  Calendar,
  Check,
  Database,
  Droplets,
  ExternalLink,
  Flame,
  Github,
  Home,
  Minus,
  Plus,
  Repeat,
  Settings,
  Smartphone,
  Target,
} from 'lucide-react';
import { ASSETS } from '../data/portfolioData';

type OrbitTab = 'today' | 'routines' | 'goals' | 'wellness' | 'settings';

interface OrbitAccent {
  id: string;
  name: string;
  hex: string;
  glow: string;
}

// Directly mirrors cod3-assassin/Orbit src/design/colors.js ACCENT_PALETTES
const ORBIT_ACCENTS: OrbitAccent[] = [
  { id: 'indigo', name: 'Electric Indigo', hex: '#6366F1', glow: 'rgba(99,102,241,0.34)' },
  { id: 'cyan', name: 'Cyber Cyan', hex: '#06B6D4', glow: 'rgba(6,182,212,0.34)' },
  { id: 'emerald', name: 'Emerald Mint', hex: '#10B981', glow: 'rgba(16,185,129,0.34)' },
  { id: 'violet', name: 'Neon Violet', hex: '#8B5CF6', glow: 'rgba(139,92,246,0.34)' },
  { id: 'amber', name: 'Sunset Gold', hex: '#F59E0B', glow: 'rgba(245,158,11,0.34)' },
  { id: 'rose', name: 'Vibrant Coral', hex: '#F43F5E', glow: 'rgba(244,63,94,0.34)' },
];

const WELLNESS_BARS = [
  { day: 'M', h: 52 },
  { day: 'T', h: 74 },
  { day: 'W', h: 61 },
  { day: 'T', h: 88 },
  { day: 'F', h: 70 },
  { day: 'S', h: 95 },
  { day: 'S', h: 68 },
];

export function OrbitPhoneShowcase({ onInspect }: { onInspect: () => void }) {
  const [tab, setTab] = useState<OrbitTab>('today');
  const [accent, setAccent] = useState<OrbitAccent>(ORBIT_ACCENTS[0]);
  const [waterCount, setWaterCount] = useState(5);
  const [tasksDone, setTasksDone] = useState<Record<string, boolean>>({
    namaz: true,
    workout: true,
    build: false,
  });
  const [goalPct, setGoalPct] = useState(60);
  const [alertsOn, setAlertsOn] = useState(true);

  const completedTasks = Object.values(tasksDone).filter(Boolean).length;

  return (
    <div className="orbit-showcase hud-frame">
      <div className="orbit-info">
        <div className="orbit-brand-row">
          <img src={ASSETS.orbitLogo} alt="Orbit app icon" className="orbit-icon" />
          <div>
            <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
              APP-01 // REACT NATIVE · ANDROID
            </span>
            <h3 className="spotlight-title">Orbit</h3>
          </div>
        </div>

        <p className="spotlight-copy">
          Interactive device preview recreating Orbit&apos;s real 5-tab UI,{' '}
          <strong>local-first SQLite</strong> workflow, Notifee reminders, and live 6-color
          accent system directly from <code>src/design/colors.js</code>. Tap inside the phone to
          test each screen.
        </p>

        <div className="orbit-accent-picker">
          <span className="kv-key">LIVE ACCENT // {accent.name.toUpperCase()}</span>
          <div className="accent-swatches" role="group" aria-label="Orbit accent palette">
            {ORBIT_ACCENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                className="accent-swatch"
                style={{
                  background: a.hex,
                  boxShadow: accent.id === a.id ? `0 0 0 2px var(--bg), 0 0 0 4px ${a.hex}` : 'none',
                }}
                aria-label={`Switch Orbit preview accent to ${a.name}`}
                aria-pressed={accent.id === a.id}
                onClick={() => setAccent(a)}
              />
            ))}
          </div>
        </div>

        <div className="tag-list">
          {['React Native 0.76', 'SQLite', 'Zustand', 'Notifee', 'Reanimated', 'MMKV'].map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <div className="spotlight-actions">
          <a
            href="https://github.com/cod3-assassin/Orbit"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Github size={16} />
            <span>View Orbit Repo</span>
          </a>
          <button type="button" className="btn" onClick={onInspect}>
            <ExternalLink size={16} />
            <span>Full Specs</span>
          </button>
        </div>

        <div className="screenshot-tip">
          <Smartphone size={14} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
          <span>
            Interactive UI simulation shown here — swap in real device screenshots anytime by
            dropping PNGs into <code>src/assets/projects/orbit/</code>.
          </span>
        </div>
      </div>

      {/* Interactive Phone Hardware Frame */}
      <div className="phone-stage">
        <div
          className="phone-frame"
          style={
            {
              '--orbit-accent': accent.hex,
              '--orbit-glow': accent.glow,
            } as React.CSSProperties
          }
          aria-label="Interactive Orbit mobile app preview"
        >
          <div className="phone-notch" aria-hidden="true">
            <span className="phone-speaker" />
            <span className="phone-cam" />
          </div>

          <div className="phone-status">
            <span>09:41</span>
            <span style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
              <span>5G</span>
              <span className="phone-batt" />
            </span>
          </div>

          <div className="phone-screen">
            {tab === 'today' && (
              <div className="orbit-pane">
                <div className="orbit-head">
                  <div>
                    <div className="orbit-kicker">TODAY · 24H</div>
                    <div className="orbit-heading">Orbit Deck</div>
                  </div>
                  <div className="orbit-ring">
                    <span>{Math.round((completedTasks / 3) * 100)}%</span>
                  </div>
                </div>

                <div className="orbit-mini-stats">
                  <div>
                    <strong>{completedTasks}/3</strong>
                    <span>Tasks</span>
                  </div>
                  <div>
                    <strong>{waterCount}/8</strong>
                    <span>Water</span>
                  </div>
                  <div>
                    <strong>7.5h</strong>
                    <span>Sleep</span>
                  </div>
                </div>

                <div className="orbit-list">
                  {[
                    { id: 'namaz', time: '05:30', label: 'Fajr & Morning Reset' },
                    { id: 'workout', time: '07:15', label: 'Walk & Mobility' },
                    { id: 'build', time: '10:00', label: 'Ship React Native UI' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`orbit-row ${tasksDone[item.id] ? 'is-done' : ''}`}
                      onClick={() =>
                        setTasksDone((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                    >
                      <span className="orbit-check">
                        {tasksDone[item.id] && <Check size={11} />}
                      </span>
                      <span className="orbit-row-text">{item.label}</span>
                      <span className="orbit-time">{item.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'routines' && (
              <div className="orbit-pane">
                <div className="orbit-kicker">ROUTINES // DAILY</div>
                <div className="orbit-heading">Morning Flow</div>

                <div className="orbit-card">
                  <div className="orbit-card-row">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Droplets size={14} style={{ color: 'var(--orbit-accent)' }} />
                      Water Intake
                    </span>
                    <span className="orbit-time">{waterCount}/8x</span>
                  </div>
                  <div className="orbit-stepper">
                    <button
                      type="button"
                      onClick={() => setWaterCount((c) => Math.max(0, c - 1))}
                      aria-label="Decrease water count"
                    >
                      <Minus size={13} />
                    </button>
                    <div className="orbit-bar">
                      <span style={{ width: `${(waterCount / 8) * 100}%` }} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setWaterCount((c) => Math.min(8, c + 1))}
                      aria-label="Increase water count"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <div className="orbit-card">
                  <div className="orbit-card-row">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Flame size={14} style={{ color: 'var(--orbit-accent)' }} />
                      7-Day Streak
                    </span>
                    <span className="orbit-time">5/7</span>
                  </div>
                  <div className="orbit-dots">
                    {[1, 1, 1, 0, 1, 1, 0].map((hit, idx) => (
                      <span key={idx} className={hit ? 'is-on' : ''} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'goals' && (
              <div className="orbit-pane">
                <div className="orbit-kicker">GOALS // 1M · 3M · 6M</div>
                <div className="orbit-heading">Milestones</div>

                <div className="orbit-card">
                  <div className="orbit-card-row">
                    <span>Release Orbit APK</span>
                    <span className="orbit-time">{goalPct}%</span>
                  </div>
                  <div className="orbit-bar" style={{ marginTop: '8px' }}>
                    <span style={{ width: `${goalPct}%` }} />
                  </div>
                  <div className="orbit-stepper" style={{ marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setGoalPct((p) => Math.max(0, p - 10))}
                      aria-label="Decrease goal progress"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="orbit-time">30D WINDOW</span>
                    <button
                      type="button"
                      onClick={() => setGoalPct((p) => Math.min(100, p + 10))}
                      aria-label="Increase goal progress"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <div className="orbit-card">
                  <div className="orbit-card-row">
                    <span>DSA Practice Log</span>
                    <span className="orbit-time">42 / 50</span>
                  </div>
                  <div className="orbit-bar" style={{ marginTop: '8px' }}>
                    <span style={{ width: '84%' }} />
                  </div>
                </div>
              </div>
            )}

            {tab === 'wellness' && (
              <div className="orbit-pane">
                <div className="orbit-kicker">WELLNESS // 7D CHART</div>
                <div className="orbit-heading">Activity Pulse</div>
                <div className="orbit-mini-stats">
                  <div>
                    <strong>48m</strong>
                    <span>Active</span>
                  </div>
                  <div>
                    <strong>7.5h</strong>
                    <span>Sleep</span>
                  </div>
                  <div>
                    <strong>{waterCount}</strong>
                    <span>Glasses</span>
                  </div>
                </div>
                <div className="orbit-chart" aria-label="7-day wellness bar chart">
                  {WELLNESS_BARS.map((b, i) => (
                    <div key={i} className="orbit-chart-col">
                      <div className="orbit-chart-track">
                        <span style={{ height: `${b.h}%` }} />
                      </div>
                      <small>{b.day}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'settings' && (
              <div className="orbit-pane">
                <div className="orbit-kicker">PREFERENCES</div>
                <div className="orbit-heading">System</div>
                <button
                  type="button"
                  className="orbit-row"
                  onClick={() => setAlertsOn((v) => !v)}
                >
                  <Bell size={14} style={{ color: 'var(--orbit-accent)' }} />
                  <span className="orbit-row-text">Notifee Reminders</span>
                  <span className="orbit-time">{alertsOn ? 'ON' : 'OFF'}</span>
                </button>
                <div className="orbit-row" style={{ cursor: 'default' }}>
                  <Database size={14} style={{ color: 'var(--orbit-accent)' }} />
                  <span className="orbit-row-text">SQLite Local DB</span>
                  <span className="orbit-time">v2</span>
                </div>
                <div className="orbit-row" style={{ cursor: 'default' }}>
                  <Calendar size={14} style={{ color: 'var(--orbit-accent)' }} />
                  <span className="orbit-row-text">Quiet Hours</span>
                  <span className="orbit-time">23:00–06:00</span>
                </div>
              </div>
            )}
          </div>

          <nav className="phone-tabs" aria-label="Orbit screen tabs">
            {[
              { id: 'today' as OrbitTab, label: 'Today', icon: Home },
              { id: 'routines' as OrbitTab, label: 'Routines', icon: Repeat },
              { id: 'goals' as OrbitTab, label: 'Goals', icon: Target },
              { id: 'wellness' as OrbitTab, label: 'Wellness', icon: Activity },
              { id: 'settings' as OrbitTab, label: 'Config', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`phone-tab ${tab === item.id ? 'active' : ''}`}
                  onClick={() => setTab(item.id)}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
