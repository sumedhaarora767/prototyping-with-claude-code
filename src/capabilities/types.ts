/**
 * Capability System Types
 *
 * This defines the capability-based architecture that enables seamless
 * switching between single and batch editing modes.
 *
 * Key Concepts:
 * - Capabilities are granular features that can be enabled/disabled per mode
 * - Panels query capabilities to determine what UI to show
 * - This allows the same panel structure with different functionality
 */

import type { EditorMode } from '../types/editor';

// All possible capabilities in the editor
export type Capability =
  // Canvas capabilities
  | 'canvas.resize'
  | 'canvas.presets'
  | 'canvas.customSize'

  // Template capabilities
  | 'template.apply'
  | 'template.save'
  | 'template.batch'

  // Background capabilities
  | 'background.color'
  | 'background.gradient'
  | 'background.image'
  | 'background.remove'
  | 'background.ai'

  // Shadow capabilities
  | 'shadow.natural'
  | 'shadow.drop'
  | 'shadow.reflection'
  | 'shadow.ai'

  // Insert capabilities
  | 'insert.shapes'
  | 'insert.images'
  | 'insert.logos'
  | 'insert.icons'
  | 'insert.stickers'
  | 'insert.graphics'

  // Text capabilities
  | 'text.full'           // Full text editing with all options
  | 'text.watermark'      // Watermark-only mode
  | 'text.font'
  | 'text.color'
  | 'text.background'
  | 'text.curvature'
  | 'text.effects'
  | 'text.position.free'  // Free positioning
  | 'text.position.preset' // Preset positions only (corners, center)

  // Layer capabilities
  | 'layer.select'
  | 'layer.reorder'
  | 'layer.delete'
  | 'layer.duplicate'
  | 'layer.lock'
  | 'layer.visibility'
  | 'layer.opacity'

  // Image adjustment capabilities (single mode only)
  | 'adjust.brightness'
  | 'adjust.contrast'
  | 'adjust.saturation'
  | 'adjust.exposure'
  | 'adjust.highlights'
  | 'adjust.shadows'
  | 'adjust.temperature'
  | 'adjust.tint'
  | 'adjust.vibrance'
  | 'adjust.sharpness'

  // Effect capabilities (single mode only)
  | 'effect.blur'
  | 'effect.noise'
  | 'effect.vignette'
  | 'effect.grain'
  | 'effect.texture'

  // Filter capabilities (single mode only)
  | 'filter.presets'
  | 'filter.custom'

  // Transform capabilities
  | 'transform.rotate'
  | 'transform.flip'
  | 'transform.scale'
  | 'transform.crop'
  | 'transform.perspective'

  // Export capabilities
  | 'export.single'
  | 'export.batch'
  | 'export.formats';

// Capability configuration
export interface CapabilityConfig {
  capability: Capability;
  label: string;
  description: string;
  icon?: string;
  modes: EditorMode[];
  // Optional: different behavior per mode
  modeConfig?: Partial<Record<EditorMode, CapabilityModeConfig>>;
}

export interface CapabilityModeConfig {
  label?: string;        // Override label for this mode
  description?: string;  // Override description
  restricted?: boolean;  // Show as restricted/limited
  options?: string[];    // Available options in this mode
}

// Panel capability requirements
export interface PanelCapabilities {
  // Minimum capabilities required to show the panel
  required: Capability[];
  // Capabilities that enhance the panel when available
  optional: Capability[];
}

// Feature gate result
export interface CapabilityCheck {
  available: boolean;
  mode: EditorMode;
  restricted: boolean;
  message?: string;
}
