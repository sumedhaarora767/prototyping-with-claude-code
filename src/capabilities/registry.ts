/**
 * Capability Registry
 *
 * This registry defines which capabilities are available in each editor mode.
 * This is the central configuration that enables seamless mode switching.
 */

import type { EditorMode } from '../types/editor';
import type { Capability, CapabilityConfig } from './types';

// Define all capabilities with their mode availability
export const CAPABILITY_REGISTRY: CapabilityConfig[] = [
  // ============================================
  // CANVAS CAPABILITIES - Available in both modes
  // ============================================
  {
    capability: 'canvas.resize',
    label: 'Resize Canvas',
    description: 'Change canvas dimensions',
    modes: ['single', 'batch'],
  },
  {
    capability: 'canvas.presets',
    label: 'Canvas Presets',
    description: 'Use preset canvas sizes',
    modes: ['single', 'batch'],
  },
  {
    capability: 'canvas.customSize',
    label: 'Custom Size',
    description: 'Set custom canvas dimensions',
    modes: ['single', 'batch'],
  },

  // ============================================
  // TEMPLATE CAPABILITIES
  // ============================================
  {
    capability: 'template.apply',
    label: 'Apply Template',
    description: 'Apply a design template',
    modes: ['single', 'batch'],
  },
  {
    capability: 'template.save',
    label: 'Save Template',
    description: 'Save current design as template',
    modes: ['single'],
  },
  {
    capability: 'template.batch',
    label: 'Batch Templates',
    description: 'Apply template to multiple images',
    modes: ['batch'],
  },

  // ============================================
  // BACKGROUND CAPABILITIES - Available in both modes
  // ============================================
  {
    capability: 'background.color',
    label: 'Color Background',
    description: 'Set a solid color background',
    modes: ['single', 'batch'],
  },
  {
    capability: 'background.gradient',
    label: 'Gradient Background',
    description: 'Set a gradient background',
    modes: ['single', 'batch'],
  },
  {
    capability: 'background.image',
    label: 'Image Background',
    description: 'Set an image as background',
    modes: ['single', 'batch'],
  },
  {
    capability: 'background.remove',
    label: 'Remove Background',
    description: 'AI-powered background removal',
    modes: ['single', 'batch'],
  },
  {
    capability: 'background.ai',
    label: 'AI Background',
    description: 'Generate background with AI',
    modes: ['single'],
  },

  // ============================================
  // SHADOW CAPABILITIES - Available in both modes
  // ============================================
  {
    capability: 'shadow.natural',
    label: 'Natural Shadow',
    description: 'Add realistic natural shadow',
    modes: ['single', 'batch'],
  },
  {
    capability: 'shadow.drop',
    label: 'Drop Shadow',
    description: 'Add drop shadow effect',
    modes: ['single', 'batch'],
  },
  {
    capability: 'shadow.reflection',
    label: 'Reflection',
    description: 'Add reflection effect',
    modes: ['single', 'batch'],
  },
  {
    capability: 'shadow.ai',
    label: 'AI Shadow',
    description: 'AI-powered shadow generation',
    modes: ['single', 'batch'],
  },

  // ============================================
  // INSERT CAPABILITIES - Mode-dependent
  // ============================================
  {
    capability: 'insert.shapes',
    label: 'Shapes',
    description: 'Insert geometric shapes',
    modes: ['single'],
  },
  {
    capability: 'insert.images',
    label: 'Images',
    description: 'Insert additional images',
    modes: ['single'],
  },
  {
    capability: 'insert.logos',
    label: 'Logos',
    description: 'Insert brand logos',
    modes: ['single', 'batch'],
    modeConfig: {
      batch: {
        label: 'Brand Logo',
        description: 'Add your brand logo to all images',
        options: ['position', 'size', 'opacity'],
      },
    },
  },
  {
    capability: 'insert.icons',
    label: 'Icons',
    description: 'Insert icons and symbols',
    modes: ['single'],
  },
  {
    capability: 'insert.stickers',
    label: 'Stickers',
    description: 'Insert stickers and decorations',
    modes: ['single'],
  },
  {
    capability: 'insert.graphics',
    label: 'Graphics',
    description: 'Insert graphic elements',
    modes: ['single'],
  },

  // ============================================
  // TEXT CAPABILITIES - Mode-dependent
  // ============================================
  {
    capability: 'text.full',
    label: 'Add Text',
    description: 'Add fully customizable text',
    modes: ['single'],
  },
  {
    capability: 'text.watermark',
    label: 'Watermark',
    description: 'Add watermark text',
    modes: ['single', 'batch'],
    modeConfig: {
      batch: {
        label: 'Add Watermark',
        description: 'Add watermark to all images',
        options: ['text', 'position', 'opacity', 'size'],
      },
    },
  },
  {
    capability: 'text.font',
    label: 'Font Selection',
    description: 'Choose text font',
    modes: ['single', 'batch'],
  },
  {
    capability: 'text.color',
    label: 'Text Color',
    description: 'Set text color',
    modes: ['single', 'batch'],
  },
  {
    capability: 'text.background',
    label: 'Text Background',
    description: 'Add background to text',
    modes: ['single'],
  },
  {
    capability: 'text.curvature',
    label: 'Text Curvature',
    description: 'Curve text along a path',
    modes: ['single'],
  },
  {
    capability: 'text.effects',
    label: 'Text Effects',
    description: 'Apply effects to text',
    modes: ['single'],
  },
  {
    capability: 'text.position.free',
    label: 'Free Position',
    description: 'Position text anywhere',
    modes: ['single'],
  },
  {
    capability: 'text.position.preset',
    label: 'Preset Position',
    description: 'Use preset positions',
    modes: ['single', 'batch'],
  },

  // ============================================
  // LAYER CAPABILITIES - Mostly single mode
  // ============================================
  {
    capability: 'layer.select',
    label: 'Select Layer',
    description: 'Select and edit layers',
    modes: ['single'],
  },
  {
    capability: 'layer.reorder',
    label: 'Reorder Layers',
    description: 'Change layer order',
    modes: ['single'],
  },
  {
    capability: 'layer.delete',
    label: 'Delete Layer',
    description: 'Delete selected layer',
    modes: ['single'],
  },
  {
    capability: 'layer.duplicate',
    label: 'Duplicate Layer',
    description: 'Duplicate selected layer',
    modes: ['single'],
  },
  {
    capability: 'layer.lock',
    label: 'Lock Layer',
    description: 'Lock layer from editing',
    modes: ['single'],
  },
  {
    capability: 'layer.visibility',
    label: 'Toggle Visibility',
    description: 'Show/hide layer',
    modes: ['single'],
  },
  {
    capability: 'layer.opacity',
    label: 'Layer Opacity',
    description: 'Adjust layer opacity',
    modes: ['single', 'batch'],
  },

  // ============================================
  // IMAGE ADJUSTMENT CAPABILITIES - Single mode only
  // ============================================
  {
    capability: 'adjust.brightness',
    label: 'Brightness',
    description: 'Adjust image brightness',
    modes: ['single'],
  },
  {
    capability: 'adjust.contrast',
    label: 'Contrast',
    description: 'Adjust image contrast',
    modes: ['single'],
  },
  {
    capability: 'adjust.saturation',
    label: 'Saturation',
    description: 'Adjust color saturation',
    modes: ['single'],
  },
  {
    capability: 'adjust.exposure',
    label: 'Exposure',
    description: 'Adjust exposure level',
    modes: ['single'],
  },
  {
    capability: 'adjust.highlights',
    label: 'Highlights',
    description: 'Adjust highlight levels',
    modes: ['single'],
  },
  {
    capability: 'adjust.shadows',
    label: 'Shadows',
    description: 'Adjust shadow levels',
    modes: ['single'],
  },
  {
    capability: 'adjust.temperature',
    label: 'Temperature',
    description: 'Adjust color temperature',
    modes: ['single'],
  },
  {
    capability: 'adjust.tint',
    label: 'Tint',
    description: 'Adjust color tint',
    modes: ['single'],
  },
  {
    capability: 'adjust.vibrance',
    label: 'Vibrance',
    description: 'Adjust color vibrance',
    modes: ['single'],
  },
  {
    capability: 'adjust.sharpness',
    label: 'Sharpness',
    description: 'Adjust image sharpness',
    modes: ['single'],
  },

  // ============================================
  // EFFECT CAPABILITIES - Single mode only
  // ============================================
  {
    capability: 'effect.blur',
    label: 'Blur',
    description: 'Apply blur effect',
    modes: ['single'],
  },
  {
    capability: 'effect.noise',
    label: 'Noise',
    description: 'Add noise effect',
    modes: ['single'],
  },
  {
    capability: 'effect.vignette',
    label: 'Vignette',
    description: 'Add vignette effect',
    modes: ['single'],
  },
  {
    capability: 'effect.grain',
    label: 'Grain',
    description: 'Add film grain effect',
    modes: ['single'],
  },
  {
    capability: 'effect.texture',
    label: 'Texture',
    description: 'Apply texture overlay',
    modes: ['single'],
  },

  // ============================================
  // FILTER CAPABILITIES - Single mode only
  // ============================================
  {
    capability: 'filter.presets',
    label: 'Filter Presets',
    description: 'Apply preset filters',
    modes: ['single'],
  },
  {
    capability: 'filter.custom',
    label: 'Custom Filters',
    description: 'Create custom filters',
    modes: ['single'],
  },

  // ============================================
  // TRANSFORM CAPABILITIES - Mostly single mode
  // ============================================
  {
    capability: 'transform.rotate',
    label: 'Rotate',
    description: 'Rotate layer or image',
    modes: ['single'],
  },
  {
    capability: 'transform.flip',
    label: 'Flip',
    description: 'Flip horizontally/vertically',
    modes: ['single'],
  },
  {
    capability: 'transform.scale',
    label: 'Scale',
    description: 'Scale layer or image',
    modes: ['single'],
  },
  {
    capability: 'transform.crop',
    label: 'Crop',
    description: 'Crop image',
    modes: ['single'],
  },
  {
    capability: 'transform.perspective',
    label: 'Perspective',
    description: 'Adjust perspective',
    modes: ['single'],
  },

  // ============================================
  // EXPORT CAPABILITIES
  // ============================================
  {
    capability: 'export.single',
    label: 'Export Image',
    description: 'Export single image',
    modes: ['single'],
  },
  {
    capability: 'export.batch',
    label: 'Export All',
    description: 'Export all images',
    modes: ['batch'],
  },
  {
    capability: 'export.formats',
    label: 'Export Formats',
    description: 'Choose export format',
    modes: ['single', 'batch'],
  },
];

// Helper function to check if a capability is available in a mode
export function isCapabilityAvailable(
  capability: Capability,
  mode: EditorMode
): boolean {
  const config = CAPABILITY_REGISTRY.find((c) => c.capability === capability);
  return config ? config.modes.includes(mode) : false;
}

// Helper function to get all capabilities for a mode
export function getCapabilitiesForMode(mode: EditorMode): Capability[] {
  return CAPABILITY_REGISTRY.filter((c) => c.modes.includes(mode)).map(
    (c) => c.capability
  );
}

// Helper function to get capability config
export function getCapabilityConfig(
  capability: Capability
): CapabilityConfig | undefined {
  return CAPABILITY_REGISTRY.find((c) => c.capability === capability);
}

// Helper function to get mode-specific config
export function getModeConfig(capability: Capability, mode: EditorMode) {
  const config = getCapabilityConfig(capability);
  if (!config) return undefined;

  return {
    ...config,
    ...(config.modeConfig?.[mode] || {}),
  };
}

// Panel definitions with their capability requirements
export const PANEL_CAPABILITIES = {
  canvas: {
    required: ['canvas.resize'] as Capability[],
    optional: ['canvas.presets', 'canvas.customSize'] as Capability[],
  },
  template: {
    required: ['template.apply'] as Capability[],
    optional: ['template.save', 'template.batch'] as Capability[],
  },
  background: {
    required: ['background.color'] as Capability[],
    optional: [
      'background.gradient',
      'background.image',
      'background.remove',
      'background.ai',
    ] as Capability[],
  },
  shadow: {
    required: ['shadow.ai'] as Capability[],
    optional: [
      'shadow.natural',
      'shadow.drop',
      'shadow.reflection',
    ] as Capability[],
  },
  insert: {
    required: [] as Capability[], // At least one insert capability needed
    optional: [
      'insert.shapes',
      'insert.images',
      'insert.logos',
      'insert.icons',
      'insert.stickers',
      'insert.graphics',
    ] as Capability[],
  },
  text: {
    required: [] as Capability[], // At least one text capability needed
    optional: [
      'text.full',
      'text.watermark',
      'text.font',
      'text.color',
      'text.background',
      'text.curvature',
      'text.effects',
      'text.position.free',
      'text.position.preset',
    ] as Capability[],
  },
  adjustments: {
    required: ['adjust.brightness'] as Capability[],
    optional: [
      'adjust.contrast',
      'adjust.saturation',
      'adjust.exposure',
      'adjust.highlights',
      'adjust.shadows',
      'adjust.temperature',
      'adjust.tint',
      'adjust.vibrance',
      'adjust.sharpness',
    ] as Capability[],
  },
  effects: {
    required: ['effect.blur'] as Capability[],
    optional: [
      'effect.noise',
      'effect.vignette',
      'effect.grain',
      'effect.texture',
    ] as Capability[],
  },
  filters: {
    required: ['filter.presets'] as Capability[],
    optional: ['filter.custom'] as Capability[],
  },
  transform: {
    required: ['transform.rotate'] as Capability[],
    optional: [
      'transform.flip',
      'transform.scale',
      'transform.crop',
      'transform.perspective',
    ] as Capability[],
  },
  layers: {
    required: ['layer.select'] as Capability[],
    optional: [
      'layer.reorder',
      'layer.delete',
      'layer.duplicate',
      'layer.lock',
      'layer.visibility',
      'layer.opacity',
    ] as Capability[],
  },
};
