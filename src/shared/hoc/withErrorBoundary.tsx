import type { ComponentType, ReactNode } from 'react';
import { ErrorBoundary } from '@/core/errors/ErrorBoundary';

export const withErrorBoundary = <P extends object>(
  Component: ComponentType<P>,
  fallback?: ReactNode
) => {
  const WrappedComponent = (props: P) => {
    return (
      <ErrorBoundary fallback={fallback}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;

  return WrappedComponent;
};
