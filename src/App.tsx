import { useState, useEffect } from 'react';
import TitleSlide from './slides/TitleSlide';
import ArchitectureSlide from './slides/ArchitectureSlide';
import MorningEmailSlide from './slides/MorningEmailSlide';
import FilteredDashboardSlide from './slides/FilteredDashboardSlide';
import SmartProductionFormsSlide from './slides/SmartProductionFormsSlide';
import DataEngineSlide from './slides/DataEngineSlide';
import DashboardViewsSlide from './slides/DashboardViewsSlide';
import DashboardPipelineSlide from './slides/DashboardPipelineSlide';
import DashboardTeamSlide from './slides/DashboardTeamSlide';
import AutomationsSlide from './slides/AutomationsSlide';
import DriveWorkflowSlide from './slides/DriveWorkflowSlide';
import ValueSlide from './slides/ValueSlide';
import ClientHandoffSlide from './slides/ClientHandoffSlide';

const SLIDES = [
  TitleSlide,               // 01 — Opening
  ArchitectureSlide,        // 02 — System blueprint
  MorningEmailSlide,        // 03 — 6 AM email kickoff
  FilteredDashboardSlide,   // 04 — What the team sees when they click their dashboard link
  SmartProductionFormsSlide, // 05 — Check-in / check-out forms (vid + photo)
  DataEngineSlide,          // 06 — Automations & integrations
  DashboardViewsSlide,      // 07 — All 6 dashboard views overview
  DashboardPipelineSlide,   // 08 — Kanban pipeline detail
  DashboardTeamSlide,       // 09 — Team workload matrix detail
  AutomationsSlide,         // 10 — Cron timeline
  DriveWorkflowSlide,       // 11 — Drive → Dashboard upload flow
  ValueSlide,               // 12 — ROI & token cost breakdown
  ClientHandoffSlide,       // 13 — Ownership transfer
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlide(prev => Math.min(prev + 1, SLIDES.length - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlide(prev => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const SlideComponent = SLIDES[currentSlide];

  return (
    <div className="w-screen h-screen overflow-hidden bg-background text-foreground relative selection:bg-primary/30">
      <div className="absolute top-8 left-12 z-50 flex items-center gap-2 pointer-events-none">
        {/* Brand Logo Header */}
        <div className="text-xl font-bold tracking-tight">
          <span className="text-foreground">DeVision</span>
          <span className="text-primary ml-1">Media</span>

        </div>
      </div>

      <div className="w-full h-full" onClick={() => setCurrentSlide(prev => Math.min(prev + 1, SLIDES.length - 1))}>
        <SlideComponent />
      </div>

      <div className="absolute bottom-8 right-12 z-50 text-sm text-muted font-mono tracking-wider font-semibold pointer-events-none">
        {String(currentSlide + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            tabIndex={-1}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all ${i === currentSlide ? 'bg-primary scale-150' : 'bg-muted hover:bg-foreground/50'
              }`}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
