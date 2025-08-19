import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PerformanceMonitor, GracefulDegradation, OnePiecePerformanceMonitor } from '../../utils/performanceOptimization';
import { ErrorLogger } from '../../utils/errorHandling';
import styles from './PerformanceMonitor.module.scss';

interface PerformanceMonitorProps {
  isVisible: boolean;
  onClose: () => void;
}

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  loadTime: number;
  errorCount: number;
  performanceLevel: 'high' | 'medium' | 'low';
}

const PerformanceMonitorComponent: React.FC<PerformanceMonitorProps> = ({ isVisible, onClose }) => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    memoryUsage: 0,
    loadTime: 0,
    errorCount: 0,
    performanceLevel: 'high'
  });
  const [isRecording, setIsRecording] = useState(false);
  const [history, setHistory] = useState<PerformanceMetrics[]>([]);

  // FPS monitoring
  useEffect(() => {
    if (!isVisible) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setMetrics(prev => ({ ...prev, fps }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isVisible]);

  // Memory and performance monitoring
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      // Memory usage (if available)
      let memoryUsage = 0;
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        memoryUsage = Math.round((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100);
      }

      // Performance level
      const performanceLevel = GracefulDegradation.getOptimizedEffectSettings();
      const level = performanceLevel.particleCount > 20 ? 'high' : 
                   performanceLevel.particleCount > 10 ? 'medium' : 'low';

      // Error count
      const errorCount = ErrorLogger.getErrorReport().length;

      // Load time (approximate)
      const loadTime = performance.now();

      const newMetrics: PerformanceMetrics = {
        fps: metrics.fps,
        memoryUsage,
        loadTime,
        errorCount,
        performanceLevel: level
      };

      setMetrics(newMetrics);

      // Record history if recording
      if (isRecording) {
        setHistory(prev => {
          const newHistory = [...prev, newMetrics];
          // Keep only last 60 entries (1 minute at 1 second intervals)
          return newHistory.slice(-60);
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisible, metrics.fps, isRecording]);

  const getPerformanceColor = (value: number, type: 'fps' | 'memory' | 'errors') => {
    switch (type) {
      case 'fps':
        if (value >= 55) return '#4CAF50'; // Green
        if (value >= 30) return '#FF9800'; // Orange
        return '#F44336'; // Red
      case 'memory':
        if (value <= 50) return '#4CAF50'; // Green
        if (value <= 80) return '#FF9800'; // Orange
        return '#F44336'; // Red
      case 'errors':
        if (value === 0) return '#4CAF50'; // Green
        if (value <= 5) return '#FF9800'; // Orange
        return '#F44336'; // Red
      default:
        return '#666';
    }
  };

  const getPerformanceLevelColor = (level: string) => {
    switch (level) {
      case 'high': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'low': return '#F44336';
      default: return '#666';
    }
  };

  const getOnePiecePerformanceReport = () => {
    return OnePiecePerformanceMonitor.getOnePiecePerformanceReport();
  };

  const getGeneralPerformanceReport = () => {
    return PerformanceMonitor.getPerformanceReport();
  };

  const clearPerformanceData = () => {
    setHistory([]);
    ErrorLogger.clearErrors();
    console.info('Performance data cleared');
  };

  const exportPerformanceData = () => {
    const data = {
      currentMetrics: metrics,
      history,
      onePieceReport: getOnePiecePerformanceReport(),
      generalReport: getGeneralPerformanceReport(),
      errorReport: ErrorLogger.getErrorReport(),
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      deviceInfo: {
        memory: (navigator as any).deviceMemory,
        hardwareConcurrency: navigator.hardwareConcurrency,
        platform: navigator.platform
      }
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `one-piece-performance-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.performanceOverlay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={styles.performanceModal}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.performanceHeader}>
            <h2>⚡ Performance Monitor</h2>
            <div className={styles.headerControls}>
              <button
                className={`${styles.recordButton} ${isRecording ? styles.recording : ''}`}
                onClick={() => setIsRecording(!isRecording)}
                title={isRecording ? 'Stop Recording' : 'Start Recording'}
              >
                {isRecording ? '⏹️' : '⏺️'}
              </button>
              <button className={styles.closeButton} onClick={onClose}>
                ✕
              </button>
            </div>
          </div>

          <div className={styles.performanceContent}>
            {/* Current Metrics */}
            <div className={styles.metricsSection}>
              <h3>Current Metrics</h3>
              <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                  <div className={styles.metricValue} style={{ color: getPerformanceColor(metrics.fps, 'fps') }}>
                    {metrics.fps}
                  </div>
                  <div className={styles.metricLabel}>FPS</div>
                  <div className={styles.metricTarget}>Target: 60</div>
                </div>

                <div className={styles.metricCard}>
                  <div className={styles.metricValue} style={{ color: getPerformanceColor(metrics.memoryUsage, 'memory') }}>
                    {metrics.memoryUsage}%
                  </div>
                  <div className={styles.metricLabel}>Memory</div>
                  <div className={styles.metricTarget}>Target: &lt;80%</div>
                </div>

                <div className={styles.metricCard}>
                  <div className={styles.metricValue} style={{ color: getPerformanceColor(metrics.errorCount, 'errors') }}>
                    {metrics.errorCount}
                  </div>
                  <div className={styles.metricLabel}>Errors</div>
                  <div className={styles.metricTarget}>Target: 0</div>
                </div>

                <div className={styles.metricCard}>
                  <div className={styles.metricValue} style={{ color: getPerformanceLevelColor(metrics.performanceLevel) }}>
                    {metrics.performanceLevel.toUpperCase()}
                  </div>
                  <div className={styles.metricLabel}>Performance</div>
                  <div className={styles.metricTarget}>Auto-detected</div>
                </div>
              </div>
            </div>

            {/* One Piece Specific Metrics */}
            <div className={styles.metricsSection}>
              <h3>One Piece Operations</h3>
              <div className={styles.operationsGrid}>
                {(() => {
                  const report = getOnePiecePerformanceReport();
                  return Object.entries(report).map(([operation, data]) => (
                    <div key={operation} className={styles.operationCard}>
                      <div className={styles.operationName}>
                        {operation.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </div>
                      <div className={styles.operationValue}>
                        {data.average.toFixed(1)}ms
                      </div>
                      <div className={styles.operationSamples}>
                        {data.samples} samples
                      </div>
                      <div className={styles.operationStatus}>
                        {data.average < 50 ? '✅ Good' : data.average < 100 ? '⚠️ Slow' : '❌ Poor'}
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* General Performance Report */}
            <div className={styles.metricsSection}>
              <h3>General Operations</h3>
              <div className={styles.operationsGrid}>
                {(() => {
                  const report = getGeneralPerformanceReport();
                  return Object.entries(report).map(([operation, data]) => (
                    <div key={operation} className={styles.operationCard}>
                      <div className={styles.operationName}>
                        {operation.replace(/_/g, ' ').replace(/^./, str => str.toUpperCase())}
                      </div>
                      <div className={styles.operationValue}>
                        {data.average.toFixed(1)}ms
                      </div>
                      <div className={styles.operationSamples}>
                        {data.sampleCount} samples
                      </div>
                      <div className={styles.operationStatus}>
                        {data.acceptable ? '✅ Good' : '⚠️ Slow'}
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* Error Summary */}
            {metrics.errorCount > 0 && (
              <div className={styles.metricsSection}>
                <h3>Error Summary</h3>
                <div className={styles.errorSummary}>
                  {(() => {
                    const errorStats = ErrorLogger.getErrorStats();
                    return Object.entries(errorStats).map(([errorType, count]) => (
                      <div key={errorType} className={styles.errorItem}>
                        <span className={styles.errorType}>{errorType}</span>
                        <span className={styles.errorCount}>{count}</span>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* Performance History Chart */}
            {history.length > 0 && (
              <div className={styles.metricsSection}>
                <h3>Performance History</h3>
                <div className={styles.historyChart}>
                  <div className={styles.chartContainer}>
                    {history.map((entry, index) => (
                      <div
                        key={index}
                        className={styles.chartBar}
                        style={{
                          height: `${(entry.fps / 60) * 100}%`,
                          backgroundColor: getPerformanceColor(entry.fps, 'fps')
                        }}
                        title={`${entry.fps} FPS at ${new Date(Date.now() - (history.length - index) * 1000).toLocaleTimeString()}`}
                      />
                    ))}
                  </div>
                  <div className={styles.chartLabels}>
                    <span>FPS History (Last {history.length} seconds)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className={styles.controlsSection}>
              <button className={styles.controlButton} onClick={clearPerformanceData}>
                🗑️ Clear Data
              </button>
              <button className={styles.controlButton} onClick={exportPerformanceData}>
                📊 Export Report
              </button>
              <button 
                className={styles.controlButton}
                onClick={() => {
                  console.info('Performance Report:', {
                    current: metrics,
                    onePiece: getOnePiecePerformanceReport(),
                    general: getGeneralPerformanceReport(),
                    errors: ErrorLogger.getErrorStats()
                  });
                }}
              >
                📝 Log to Console
              </button>
            </div>

            {/* Performance Tips */}
            <div className={styles.tipsSection}>
              <h3>Performance Tips</h3>
              <div className={styles.tipsList}>
                {metrics.fps < 30 && (
                  <div className={styles.tip}>
                    🎯 Low FPS detected. Try closing other browser tabs or reducing visual effects.
                  </div>
                )}
                {metrics.memoryUsage > 80 && (
                  <div className={styles.tip}>
                    💾 High memory usage. Consider refreshing the page to clear memory.
                  </div>
                )}
                {metrics.errorCount > 5 && (
                  <div className={styles.tip}>
                    ⚠️ Multiple errors detected. Check the browser console for details.
                  </div>
                )}
                {metrics.performanceLevel === 'low' && (
                  <div className={styles.tip}>
                    📱 Performance optimizations are active for your device.
                  </div>
                )}
                <div className={styles.tip}>
                  ⚡ The app automatically adjusts visual effects based on your device performance.
                </div>
                <div className={styles.tip}>
                  🔧 Enable hardware acceleration in your browser settings for better performance.
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PerformanceMonitorComponent;