import React, { useState, useEffect } from 'react';
import { LuckModifierProvider } from './contexts/LuckModifierContext';
import BattleSystemExample from './examples/battleSystemExample';
import VisualEffectsExample from './examples/visualEffectsExample';
import HelpModal, { useHelpSystem, Tooltip } from './components/UI/HelpSystem';
import PerformanceMonitorComponent from './components/UI/PerformanceMonitor';
import ErrorBoundary from './components/UI/ErrorBoundary';
import AccessibilityEnhancements, { announceToScreenReader } from './components/UI/AccessibilityEnhancements';
import { setupGlobalErrorHandling, PerformanceError, ErrorLogger } from './utils/errorHandling';
import { PerformanceMonitor, AnimationOptimizer } from './utils/performanceOptimization';
import './styles/globals.scss';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'battle' | 'effects'>('effects');
  const { isHelpOpen, helpSection, openHelp, closeHelp } = useHelpSystem();
  const [showPerformanceReport, setShowPerformanceReport] = useState(false);
  const [showPerformanceMonitor, setShowPerformanceMonitor] = useState(false);

  // Setup global error handling and performance monitoring on mount
  useEffect(() => {
    setupGlobalErrorHandling();
    
    // Initialize performance monitoring
    console.info('One Piece Spinverse initialized with performance monitoring');
    
    // Announce app initialization to screen readers
    setTimeout(() => {
      announceToScreenReader('One Piece Spinverse Character Generator loaded successfully. Use tab to navigate through the interface.', 'polite');
    }, 1000);
    
    // Cleanup on unmount
    return () => {
      AnimationOptimizer.cancelAnimations();
    };
  }, []);

  // Announce view changes to screen readers
  useEffect(() => {
    const viewNames = {
      home: 'Home page',
      battle: 'Battle System',
      effects: 'Visual Effects showcase'
    };
    announceToScreenReader(`Switched to ${viewNames[currentView]}`, 'polite');
  }, [currentView]);

  // Performance monitoring
  const getPerformanceReport = () => {
    const report = PerformanceMonitor.getPerformanceReport();
    const errorStats = ErrorLogger.getErrorStats();
    
    return {
      performance: report,
      errors: errorStats,
      totalErrors: ErrorLogger.getErrorReport().length
    };
  };

  return (
    <LuckModifierProvider>
      <div className="App">
        <header className="app-header" id="navigation">
          <h1 className="pirate-font">
            <Tooltip term="One Piece">
              One Piece: Spinverse Character Generator
            </Tooltip>
          </h1>
          <p>Create your unique <Tooltip term="One Piece">One Piece</Tooltip> character through spinning wheels!</p>
          
          <nav style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <button 
              onClick={() => setCurrentView('home')}
              style={{
                padding: '10px 20px',
                backgroundColor: currentView === 'home' ? '#FFD700' : '#666',
                color: currentView === 'home' ? '#000' : '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentView('battle')}
              style={{
                padding: '10px 20px',
                backgroundColor: currentView === 'battle' ? '#FFD700' : '#666',
                color: currentView === 'battle' ? '#000' : '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Battle System
            </button>
            <button 
              onClick={() => setCurrentView('effects')}
              style={{
                padding: '10px 20px',
                backgroundColor: currentView === 'effects' ? '#FFD700' : '#666',
                color: currentView === 'effects' ? '#000' : '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Visual Effects
            </button>
            <button 
              onClick={() => openHelp('overview')}
              style={{
                padding: '10px 20px',
                backgroundColor: '#2196F3',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
              id="help"
              aria-label="Open help documentation"
            >
              📖 Help
            </button>
            <button 
              onClick={() => setShowPerformanceReport(!showPerformanceReport)}
              style={{
                padding: '10px 20px',
                backgroundColor: showPerformanceReport ? '#4CAF50' : '#666',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9em'
              }}
            >
              ⚡ Performance
            </button>
            <button 
              onClick={() => setShowPerformanceMonitor(true)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#9C27B0',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9em'
              }}
            >
              📊 Monitor
            </button>
          </nav>

          {showPerformanceReport && (
            <div style={{
              marginTop: '20px',
              padding: '15px',
              background: 'rgba(0, 0, 0, 0.8)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '0.9em',
              maxWidth: '600px',
              margin: '20px auto 0'
            }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#FFD700' }}>Performance Report</h3>
              {(() => {
                const report = getPerformanceReport();
                return (
                  <div>
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Operations:</strong>
                      {Object.entries(report.performance).map(([name, data]) => (
                        <div key={name} style={{ marginLeft: '10px', fontSize: '0.8em' }}>
                          {name}: {data.average.toFixed(2)}ms avg 
                          <span style={{ color: data.acceptable ? '#4CAF50' : '#F44336' }}>
                            {data.acceptable ? ' ✓' : ' ⚠️'}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <strong>Errors:</strong> {report.totalErrors} total
                      {Object.entries(report.errors).map(([type, count]) => (
                        <div key={type} style={{ marginLeft: '10px', fontSize: '0.8em' }}>
                          {type}: {count}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </header>
        
        <main id="main-content">
          {currentView === 'home' ? (
            <div className="coming-soon" style={{ padding: '40px 20px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
              <h2 style={{ color: '#FFD700', marginBottom: '20px' }}>Welcome to the Grand Line!</h2>
              <p style={{ fontSize: '1.1em', marginBottom: '15px' }}>
                Character generation system coming soon...
              </p>
              <p style={{ marginBottom: '15px' }}>
                <Tooltip term="Luck">Luck modifier</Tooltip> system is now available!
              </p>
              <p style={{ marginBottom: '15px' }}>
                <strong>New:</strong> <Tooltip term="Battle">Battle System</Tooltip> is now implemented! Click "Battle System" above to test it.
              </p>
              <p style={{ marginBottom: '20px' }}>
                <strong>Latest:</strong> One Piece Visual Effects are now live! Click "Visual Effects" to see the showcase.
              </p>
              
              <div style={{ 
                background: 'rgba(251, 191, 36, 0.1)', 
                border: '2px solid #FFD700', 
                borderRadius: '10px', 
                padding: '20px', 
                marginTop: '30px' 
              }}>
                <h3 style={{ color: '#FFD700', marginBottom: '15px' }}>🎯 Features Implemented</h3>
                <ul style={{ textAlign: 'left', maxWidth: '500px', margin: '0 auto' }}>
                  <li>✅ 7-tier <Tooltip term="Rarity">rarity system</Tooltip> with authentic One Piece scaling</li>
                  <li>✅ <Tooltip term="Devil Fruit">Devil Fruit</Tooltip>, <Tooltip term="Haki">Haki</Tooltip>, and race-based power calculations</li>
                  <li>✅ Smooth 60fps wheel animations with performance optimization</li>
                  <li>✅ Comprehensive error handling and validation</li>
                  <li>✅ One Piece themed loading states and visual effects</li>
                  <li>✅ Interactive help system with term tooltips</li>
                  <li>✅ Battle system with lore-accurate power scaling</li>
                  <li>✅ Mobile-responsive design with touch optimization</li>
                </ul>
              </div>

              <div style={{ marginTop: '30px' }}>
                <button 
                  onClick={() => openHelp('overview')}
                  style={{
                    padding: '15px 30px',
                    background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1.1em',
                    fontWeight: '600',
                    cursor: 'pointer',
                    marginRight: '15px'
                  }}
                >
                  📖 Learn How to Play
                </button>
                <button 
                  onClick={() => setCurrentView('effects')}
                  style={{
                    padding: '15px 30px',
                    background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1.1em',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  ✨ See Visual Effects
                </button>
              </div>
            </div>
          ) : currentView === 'battle' ? (
            <BattleSystemExample />
          ) : (
            <VisualEffectsExample />
          )}
        </main>

        <HelpModal 
          isOpen={isHelpOpen} 
          onClose={closeHelp} 
          section={helpSection} 
        />

        <PerformanceMonitorComponent
          isVisible={showPerformanceMonitor}
          onClose={() => setShowPerformanceMonitor(false)}
        />
      </div>
    </LuckModifierProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <AccessibilityEnhancements>
        <AppContent />
      </AccessibilityEnhancements>
    </ErrorBoundary>
  );
}

export default App;