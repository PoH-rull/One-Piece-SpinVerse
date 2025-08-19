import React, { Component, ErrorInfo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ErrorLogger, ErrorRecoverySystem } from '../../utils/errorHandling';
import styles from './ErrorBoundary.module.scss';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  retryCount: number;
}

class ErrorBoundary extends Component<Props, State> {
  private maxRetries = 3;

  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error
    ErrorLogger.logError(error, {
      component: 'ErrorBoundary',
      errorInfo,
      stage: 'react_error_boundary'
    });

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    this.setState({
      error,
      errorInfo
    });

    // Attempt automatic recovery
    setTimeout(() => {
      if (this.state.retryCount < this.maxRetries) {
        const recovered = ErrorRecoverySystem.attemptRecovery(error);
        if (recovered) {
          this.handleRetry();
        }
      }
    }, 1000);
  }

  handleRetry = () => {
    if (this.state.retryCount < this.maxRetries) {
      this.setState(prevState => ({
        hasError: false,
        error: null,
        errorInfo: null,
        retryCount: prevState.retryCount + 1
      }));
    }
  };

  handleReload = () => {
    window.location.reload();
  };

  handleReportError = () => {
    if (this.state.error) {
      const errorReport = {
        error: {
          name: this.state.error.name,
          message: this.state.error.message,
          stack: this.state.error.stack
        },
        errorInfo: this.state.errorInfo,
        userAgent: navigator.userAgent,
        url: window.location.href,
        timestamp: new Date().toISOString(),
        retryCount: this.state.retryCount
      };

      const blob = new Blob([JSON.stringify(errorReport, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `one-piece-error-report-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <motion.div
          className={styles.errorBoundary}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.errorContainer}>
            <div className={styles.errorIcon}>
              ⚠️
            </div>
            
            <h2 className={styles.errorTitle}>
              Oops! Something went wrong on the Grand Line!
            </h2>
            
            <p className={styles.errorMessage}>
              Don't worry, even the strongest pirates face unexpected storms. 
              We've logged this error and our crew is working to fix it.
            </p>

            {this.state.error && (
              <details className={styles.errorDetails}>
                <summary>Technical Details</summary>
                <div className={styles.errorInfo}>
                  <strong>Error:</strong> {this.state.error.name}
                  <br />
                  <strong>Message:</strong> {this.state.error.message}
                  <br />
                  <strong>Retry Count:</strong> {this.state.retryCount}/{this.maxRetries}
                </div>
              </details>
            )}

            <div className={styles.errorActions}>
              {this.state.retryCount < this.maxRetries && (
                <button 
                  className={styles.retryButton}
                  onClick={this.handleRetry}
                >
                  🔄 Try Again ({this.maxRetries - this.state.retryCount} attempts left)
                </button>
              )}
              
              <button 
                className={styles.reloadButton}
                onClick={this.handleReload}
              >
                🔃 Reload Page
              </button>
              
              <button 
                className={styles.reportButton}
                onClick={this.handleReportError}
              >
                📋 Download Error Report
              </button>
            </div>

            <div className={styles.errorTips}>
              <h3>What you can try:</h3>
              <ul>
                <li>Refresh the page (Ctrl+F5 or Cmd+R)</li>
                <li>Clear your browser cache and cookies</li>
                <li>Try using a different browser</li>
                <li>Check if JavaScript is enabled</li>
                <li>Disable browser extensions temporarily</li>
                <li>Make sure you have a stable internet connection</li>
              </ul>
            </div>

            <div className={styles.errorFooter}>
              <p>
                If the problem persists, you can download the error report above 
                and contact our support team. We appreciate your patience as we 
                work to improve your One Piece adventure!
              </p>
            </div>
          </div>
        </motion.div>
      );
    }

    return this.props.children;
  }
}

// Higher-order component for wrapping components with error boundary
export const withErrorBoundary = <P extends object>(
  Component: React.ComponentType<P>,
  fallback?: ReactNode,
  onError?: (error: Error, errorInfo: ErrorInfo) => void
) => {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary fallback={fallback} onError={onError}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
  return WrappedComponent;
};

// Hook for error boundary functionality in functional components
export const useErrorHandler = () => {
  const [error, setError] = React.useState<Error | null>(null);

  const resetError = () => setError(null);

  const handleError = React.useCallback((error: Error) => {
    ErrorLogger.logError(error, { stage: 'manual_error_handling' });
    setError(error);
  }, []);

  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return { handleError, resetError };
};

export default ErrorBoundary;