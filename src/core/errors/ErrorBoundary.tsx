import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { logger } from '@/shared/utils/logger';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    logger.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-base-100">
          <div className="card glass-card max-w-md">
            <div className="card-body text-center">
              <h2 className="card-title text-error justify-center">Something went wrong</h2>
              <p className="text-base-content/70">
                {this.state.error?.message || 'An unexpected error occurred'}
              </p>
              <div className="card-actions justify-center mt-4">
                <button className="btn btn-primary" onClick={this.handleReset}>
                  Try Again
                </button>
                <button className="btn btn-ghost" onClick={() => window.location.reload()}>
                  Reload Page
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
