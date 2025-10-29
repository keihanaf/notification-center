import { useEffect, useRef } from 'react';
import type { ComponentType } from 'react';
import { logger } from '@/shared/utils/logger';

export const withRenderLogger = <P extends object>(
  Component: ComponentType<P>,
  componentName?: string
) => {
  const WrappedComponent = (props: P) => {
    const renderCount = useRef(0);
    const name = componentName || Component.displayName || Component.name || 'Component';

    useEffect(() => {
      renderCount.current += 1;
      logger.debug(`[Render Logger] ${name} rendered (count: ${renderCount.current})`);
    });

    return <Component {...props} />;
  };

  WrappedComponent.displayName = `withRenderLogger(${
    componentName || Component.displayName || Component.name
  })`;

  return WrappedComponent;
};
