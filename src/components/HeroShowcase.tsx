import { BarChart3, Calendar, CheckCircle2, Clock, Code2, Layers, Settings, Smartphone, Users, Zap } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/site';

const sprintSlots = [
  { day: 'Mon', date: '18', task: 'UI System', time: '09:00 – 10:30', tone: 'teal' },
  { day: 'Tue', date: '19', task: 'API Build', time: '10:00 – 12:00', tone: 'navy' },
  { day: 'Wed', date: '20', task: 'Sprint Review', time: '11:00 – 12:00', tone: 'ice' },
  { day: 'Thu', date: '21', task: 'QA & Speed', time: '09:30 – 11:00', tone: 'teal' },
  { day: 'Fri', date: '22', task: 'Live Launch', time: '10:30 – 11:30', tone: 'navy' },
] as const;

export function HeroShowcase() {
  const [liveMode, setLiveMode] = useState(true);

  return (
    <div className="glass-stack" aria-label="Build Run Time Studio workspace visual">
      {/* Main Frosted Glass Studio Window */}
      <div className="glass-sheet-main">
        <div className="glass-window-top">
          <div className="glass-win-title">
            <span className="glass-app-badge">
              <img src={siteConfig.logoMarkPath} alt="" aria-hidden="true" width="48" height="32" />
            </span>
            <strong>Delivery Hub</strong>
          </div>
          <div className="glass-top-pills" aria-hidden="true">
            <span className="active">Roadmap</span>
            <span>Design</span>
            <span>Code</span>
          </div>
          <span className="glass-status-dot" aria-hidden="true" />
        </div>

        <div className="glass-window-grid">
          <aside className="glass-sidebar" aria-hidden="true">
            <span className="active"><Calendar size={13} /> Roadmap</span>
            <span><Layers size={13} /> UI Systems</span>
            <span><Code2 size={13} /> Web &amp; Apps</span>
            <span><Zap size={13} /> Automation</span>
            <span><Users size={13} /> Client Portal</span>
            <span><Settings size={13} /> Hosting</span>
          </aside>

          <div className="glass-canvas">
            <div className="glass-canvas-head">
              <strong>Release Sprint · Week 02</strong>
              <span>5 milestones active</span>
            </div>

            <div className="glass-cal-cols">
              {sprintSlots.map((slot) => (
                <div key={slot.day} className="glass-cal-col">
                  <div className="glass-cal-day">
                    <span>{slot.day}</span>
                    <strong>{slot.date}</strong>
                  </div>
                  <div className={`glass-cal-block tone-${slot.tone}`}>
                    <strong>{slot.task}</strong>
                    <span>{slot.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Peeking Integrations Glass Card */}
      <div className="glass-sheet-mid" aria-hidden="true">
        <span><Code2 size={15} /> React</span>
        <span><Smartphone size={15} /> Mobile</span>
        <span><Layers size={15} /> Figma</span>
        <span><BarChart3 size={15} /> Analytics</span>
      </div>

      {/* Interactive Availability Bottom Glass Bar */}
      <button
        type="button"
        className="glass-sheet-bottom"
        onClick={() => setLiveMode((prev) => !prev)}
        aria-pressed={liveMode}
      >
        <span className="glass-avail-label">
          <Clock size={14} aria-hidden="true" />
          <span>{liveMode ? 'Accepting new projects' : 'Schedule discovery call'}</span>
        </span>
        <span className={`glass-toggle${liveMode ? ' on' : ''}`} aria-hidden="true">
          <i />
        </span>
        <span className="glass-avail-badge">
          <CheckCircle2 size={13} aria-hidden="true" /> Reply &lt; 24h
        </span>
      </button>
    </div>
  );
}
