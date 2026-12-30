import React, { useState } from 'react';
import { CanvasMode } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ScreenshotsSection } from './components/ScreenshotsSection';
import { DownloadSection } from './components/DownloadSection';
import { TechAndRoadmapSection } from './components/TechAndRoadmapSection';
import { DeveloperSection } from './components/DeveloperSection';
import { Footer } from './components/Footer';

const CANVAS_CLASS_MAP: Record<CanvasMode, string> = {
  mist: 'canvas-mist',
  grid: 'canvas-grid',
  dots: 'canvas-dots',
  grain: 'canvas-grain',
};

export function App() {
  const [canvasMode, setCanvasMode] = useState<CanvasMode>('mist');

  return (
    <div className="min-h-screen bg-[#0B0C10] text-[#F3F4F6] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#8B7CFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0C10]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <div className={CANVAS_CLASS_MAP[canvasMode]}>
          <HeroSection
            canvasMode={canvasMode}
            onCanvasModeChange={setCanvasMode}
          />
        </div>
        <PillarsSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <DownloadSection />
        <TechAndRoadmapSection />
        <DeveloperSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
