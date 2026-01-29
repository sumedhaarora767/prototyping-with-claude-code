/**
 * Core Editor Types
 *
 * This file defines the fundamental types for the multi-mode image editor.
 * The architecture supports seamless switching between single and batch modes.
 */

// Editor Modes
export type EditorMode = 'single' | 'batch';

// Layer Types - What can exist on the canvas
export type LayerType =
  | 'image'      // The main image(s) being edited
  | 'text'       // Text layers
  | 'shape'      // Shapes (rectangles, circles, etc.)
  | 'logo'       // Logo/brand images (subset available in batch)
  | 'shadow'     // AI-generated shadows
  | 'background' // Background layer
  | 'watermark'; // Watermark text (subset available in batch)

// Base layer interface
export interface Layer {
  id: string;
  type: LayerType;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  rotation: number;
  zIndex: number;
}

// Image-specific layer
export interface ImageLayer extends Layer {
  type: 'image';
  src: string;
  adjustments: ImageAdjustments;
  effects: ImageEffects;
  filters: ImageFilter[];
  crop?: CropRect;
}

// Text layer
export interface TextLayer extends Layer {
  type: 'text' | 'watermark';
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  backgroundColor?: string;
  curvature: number;
  letterSpacing: number;
  lineHeight: number;
  textAlign: 'left' | 'center' | 'right';
}

// Shape layer
export interface ShapeLayer extends Layer {
  type: 'shape';
  shapeType: 'rectangle' | 'circle' | 'triangle' | 'polygon' | 'line';
  fill: string;
  stroke: string;
  strokeWidth: number;
  cornerRadius?: number;
}

// Logo layer (simplified image layer for batch mode)
export interface LogoLayer extends Layer {
  type: 'logo';
  src: string;
  maintainAspectRatio: boolean;
}

// Shadow layer
export interface ShadowLayer extends Layer {
  type: 'shadow';
  shadowType: 'natural' | 'drop' | 'reflection';
  intensity: number;
  blur: number;
  angle: number;
  distance: number;
}

// Background layer
export interface BackgroundLayer extends Layer {
  type: 'background';
  backgroundType: 'color' | 'gradient' | 'image' | 'transparent';
  color?: string;
  gradient?: GradientConfig;
  imageSrc?: string;
}

// Supporting types
export interface ImageAdjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  exposure: number;
  highlights: number;
  shadows: number;
  temperature: number;
  tint: number;
  vibrance: number;
  sharpness: number;
}

export interface ImageEffects {
  blur: number;
  noise: number;
  vignette: number;
  grain: number;
}

export interface ImageFilter {
  id: string;
  name: string;
  intensity: number;
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GradientConfig {
  type: 'linear' | 'radial';
  angle: number;
  stops: Array<{ color: string; position: number }>;
}

// Canvas configuration
export interface CanvasConfig {
  width: number;
  height: number;
  unit: 'px' | 'in' | 'cm';
  dpi: number;
  preset?: string;
}

// Template
export interface Template {
  id: string;
  name: string;
  thumbnail: string;
  canvas: CanvasConfig;
  layers: Layer[];
  category: string;
  supportsBatch: boolean;
}

// Image item in batch mode
export interface ImageItem {
  id: string;
  src: string;
  originalName: string;
  thumbnail: string;
  selected: boolean;
}

// Union type for all layer types
export type AnyLayer =
  | ImageLayer
  | TextLayer
  | ShapeLayer
  | LogoLayer
  | ShadowLayer
  | BackgroundLayer;

// Default adjustments
export const DEFAULT_ADJUSTMENTS: ImageAdjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  exposure: 0,
  highlights: 0,
  shadows: 0,
  temperature: 0,
  tint: 0,
  vibrance: 0,
  sharpness: 0,
};

export const DEFAULT_EFFECTS: ImageEffects = {
  blur: 0,
  noise: 0,
  vignette: 0,
  grain: 0,
};
