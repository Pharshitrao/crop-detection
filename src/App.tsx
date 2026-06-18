import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DiagnosisForm from './components/DiagnosisForm';
import DiseaseLibrary from './components/DiseaseLibrary';
import DiagnosisHistory from './components/DiagnosisHistory';
import CameraScanner from './components/CameraScanner';
import DiseaseHeatmap from './components/DiseaseHeatmap';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import CommunityForum from './components/CommunityForum';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  function navigate(view: string) {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Register service worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      const swUrl = `${import.meta.env.BASE_URL}sw.js`;
      navigator.serviceWorker.register(swUrl).catch(() => {
        // SW registration failed, continue without it
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header currentView={currentView} onNavigate={navigate} />

      <main className="pt-16">
        {currentView === 'home' && <Hero onNavigate={navigate} />}
        {currentView === 'diagnose' && <DiagnosisForm onResults={() => {}} />}
        {currentView === 'scanner' && <CameraScanner />}
        {currentView === 'library' && <DiseaseLibrary />}
        {currentView === 'heatmap' && <DiseaseHeatmap />}
        {currentView === 'dashboard' && <AnalyticsDashboard />}
        {currentView === 'forum' && <CommunityForum />}
        {currentView === 'history' && <DiagnosisHistory />}
      </main>

      <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 mt-auto transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              CropClinic — AI-assisted crop disease diagnosis for Karnataka, India
            </p>
            <p className="text-xs text-gray-300 dark:text-gray-600">
              For accurate diagnosis, consult your local Krishi Vigyan Kendra
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
