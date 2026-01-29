/**
 * Feature Gate Component
 *
 * Conditionally renders content based on capability availability.
 * This is a key component for the seamless mode switching architecture.
 */

import type { ReactNode } from 'react';
import type { Capability } from '../../capabilities/types';
import { useEditorMode } from '../../contexts/EditorModeContext';

interface FeatureGateProps {
  // Single capability or array of capabilities
  capability: Capability | Capability[];
  // Require all capabilities (AND) or just one (OR)
  requireAll?: boolean;
  // What to render when capability is available
  children: ReactNode;
  // Optional fallback when not available
  fallback?: ReactNode;
  // Show a "not available" placeholder instead of hiding
  showPlaceholder?: boolean;
  // Custom placeholder message
  placeholderMessage?: string;
}

export function FeatureGate({
  capability,
  requireAll = true,
  children,
  fallback,
  showPlaceholder = false,
  placeholderMessage,
}: FeatureGateProps) {
  const { hasCapability, mode } = useEditorMode();

  const capabilities = Array.isArray(capability) ? capability : [capability];
  const isAvailable = requireAll
    ? capabilities.every(hasCapability)
    : capabilities.some(hasCapability);

  if (isAvailable) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  if (showPlaceholder) {
    return (
      <div className="feature-placeholder">
        <span className="feature-placeholder-text">
          {placeholderMessage ||
            `Available in ${mode === 'single' ? 'batch' : 'single'} mode`}
        </span>
      </div>
    );
  }

  return null;
}

// Hook version for more complex logic
export function useFeatureGate(
  capability: Capability | Capability[],
  requireAll: boolean = true
) {
  const { hasCapability, mode, checkCapability } = useEditorMode();

  const capabilities = Array.isArray(capability) ? capability : [capability];
  const isAvailable = requireAll
    ? capabilities.every(hasCapability)
    : capabilities.some(hasCapability);

  const checks = capabilities.map((cap) => ({
    capability: cap,
    ...checkCapability(cap),
  }));

  return {
    isAvailable,
    mode,
    checks,
    unavailableCapabilities: checks.filter((c) => !c.available),
  };
}
