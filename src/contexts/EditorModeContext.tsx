/**
 * Editor Mode Context
 *
 * Manages the current editor mode (single vs batch) and provides
 * capability checking utilities to child components.
 */

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import type { EditorMode } from '../types/editor';
import type { Capability, CapabilityCheck, CapabilityConfig } from '../capabilities/types';
import {
  isCapabilityAvailable,
  getCapabilitiesForMode,
  getCapabilityConfig,
  getModeConfig,
} from '../capabilities/registry';

interface EditorModeContextValue {
  // Current mode
  mode: EditorMode;
  setMode: (mode: EditorMode) => void;
  toggleMode: () => void;

  // Capability checking
  hasCapability: (capability: Capability) => boolean;
  checkCapability: (capability: Capability) => CapabilityCheck;
  getAvailableCapabilities: () => Capability[];
  getCapabilityLabel: (capability: Capability) => string;

  // Mode-specific config
  getModeSpecificConfig: (capability: Capability) => CapabilityConfig | undefined;

  // Batch-specific
  imageCount: number;
  setImageCount: (count: number) => void;
}

const EditorModeContext = createContext<EditorModeContextValue | undefined>(undefined);

interface EditorModeProviderProps {
  children: ReactNode;
  initialMode?: EditorMode;
}

export function EditorModeProvider({
  children,
  initialMode = 'single',
}: EditorModeProviderProps) {
  const [mode, setMode] = useState<EditorMode>(initialMode);
  const [imageCount, setImageCount] = useState(initialMode === 'single' ? 1 : 0);

  // Toggle between modes
  const toggleMode = useCallback(() => {
    setMode((current) => (current === 'single' ? 'batch' : 'single'));
  }, []);

  // Check if a capability is available in current mode
  const hasCapability = useCallback(
    (capability: Capability): boolean => {
      return isCapabilityAvailable(capability, mode);
    },
    [mode]
  );

  // Get detailed capability check result
  const checkCapability = useCallback(
    (capability: Capability): CapabilityCheck => {
      const available = isCapabilityAvailable(capability, mode);
      const config = getCapabilityConfig(capability);
      const otherMode = mode === 'single' ? 'batch' : 'single';
      const availableInOther = config?.modes.includes(otherMode) ?? false;

      return {
        available,
        mode,
        restricted: available && config?.modeConfig?.[mode]?.restricted === true,
        message: !available && availableInOther
          ? `This feature is only available in ${otherMode} mode`
          : undefined,
      };
    },
    [mode]
  );

  // Get all capabilities for current mode
  const getAvailableCapabilities = useCallback((): Capability[] => {
    return getCapabilitiesForMode(mode);
  }, [mode]);

  // Get label for capability (may differ per mode)
  const getCapabilityLabel = useCallback(
    (capability: Capability): string => {
      const config = getModeConfig(capability, mode);
      return config?.label ?? capability;
    },
    [mode]
  );

  // Get mode-specific configuration
  const getModeSpecificConfig = useCallback(
    (capability: Capability): CapabilityConfig | undefined => {
      return getModeConfig(capability, mode);
    },
    [mode]
  );

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggleMode,
      hasCapability,
      checkCapability,
      getAvailableCapabilities,
      getCapabilityLabel,
      getModeSpecificConfig,
      imageCount,
      setImageCount,
    }),
    [
      mode,
      toggleMode,
      hasCapability,
      checkCapability,
      getAvailableCapabilities,
      getCapabilityLabel,
      getModeSpecificConfig,
      imageCount,
    ]
  );

  return (
    <EditorModeContext.Provider value={value}>
      {children}
    </EditorModeContext.Provider>
  );
}

export function useEditorMode() {
  const context = useContext(EditorModeContext);
  if (!context) {
    throw new Error('useEditorMode must be used within EditorModeProvider');
  }
  return context;
}

// Hook for checking multiple capabilities at once
export function useCapabilities(capabilities: Capability[]) {
  const { hasCapability, checkCapability, mode } = useEditorMode();

  return useMemo(() => {
    const results = capabilities.map((cap) => ({
      capability: cap,
      ...checkCapability(cap),
    }));

    return {
      mode,
      all: results.every((r) => r.available),
      some: results.some((r) => r.available),
      results,
    };
  }, [capabilities, checkCapability, hasCapability, mode]);
}
