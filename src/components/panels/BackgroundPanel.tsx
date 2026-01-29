/**
 * Background Panel
 *
 * Background controls available in both modes.
 * AI background generation is single-mode only.
 */

import { useState } from 'react';
import { Palette, Image as ImageIcon, Sparkles, Trash2 } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

const PRESET_COLORS = [
  '#ffffff',
  '#000000',
  '#f3f4f6',
  '#1f2937',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
];

const GRADIENT_PRESETS = [
  { name: 'Sunset', colors: ['#f97316', '#ec4899'] },
  { name: 'Ocean', colors: ['#06b6d4', '#3b82f6'] },
  { name: 'Forest', colors: ['#22c55e', '#14532d'] },
  { name: 'Purple', colors: ['#8b5cf6', '#ec4899'] },
  { name: 'Neutral', colors: ['#f3f4f6', '#d1d5db'] },
  { name: 'Dark', colors: ['#1f2937', '#000000'] },
];

export function BackgroundPanel() {
  const { mode } = useEditorMode();
  const { layers, updateLayer } = useEditorState();

  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [gradientAngle, setGradientAngle] = useState(45);

  // Find background layer
  const backgroundLayer = layers.find((l) => l.type === 'background');

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    if (backgroundLayer) {
      updateLayer(backgroundLayer.id, {
        backgroundType: 'color',
        color,
      });
    }
  };

  const handleGradientSelect = (gradient: typeof GRADIENT_PRESETS[0]) => {
    if (backgroundLayer) {
      updateLayer(backgroundLayer.id, {
        backgroundType: 'gradient',
        gradient: {
          type: 'linear',
          angle: gradientAngle,
          stops: [
            { color: gradient.colors[0], position: 0 },
            { color: gradient.colors[1], position: 100 },
          ],
        },
      });
    }
  };

  const handleRemoveBackground = () => {
    if (backgroundLayer) {
      updateLayer(backgroundLayer.id, {
        backgroundType: 'transparent',
      });
    }
  };

  return (
    <Panel
      id="background"
      title="Background"
      icon={<Palette size={18} />}
      requiredCapabilities={['background.color']}
    >
      {/* Solid Color */}
      <PanelSection title="Solid Color" capability="background.color">
        <div className="color-grid">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              className={`color-swatch ${selectedColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color)}
            />
          ))}
        </div>
        <PanelRow label="Custom">
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="color-input"
          />
        </PanelRow>
      </PanelSection>

      {/* Gradient */}
      <PanelSection title="Gradient" capability="background.gradient">
        <div className="gradient-grid">
          {GRADIENT_PRESETS.map((gradient) => (
            <button
              key={gradient.name}
              className="gradient-swatch"
              style={{
                background: `linear-gradient(${gradientAngle}deg, ${gradient.colors[0]}, ${gradient.colors[1]})`,
              }}
              onClick={() => handleGradientSelect(gradient)}
            >
              <span>{gradient.name}</span>
            </button>
          ))}
        </div>
        <PanelRow label="Angle">
          <input
            type="range"
            min="0"
            max="360"
            value={gradientAngle}
            onChange={(e) => setGradientAngle(parseInt(e.target.value, 10))}
            className="slider-input"
          />
          <span className="slider-value">{gradientAngle}°</span>
        </PanelRow>
      </PanelSection>

      {/* Background Image */}
      <PanelSection title="Image" capability="background.image">
        <button className="upload-button">
          <ImageIcon size={18} />
          <span>Upload Background</span>
        </button>
      </PanelSection>

      {/* Remove Background */}
      <PanelSection title="Remove" capability="background.remove">
        <button className="action-button danger" onClick={handleRemoveBackground}>
          <Trash2 size={16} />
          <span>Remove Background</span>
        </button>
        <p className="helper-text">
          {mode === 'batch'
            ? 'Remove background from all selected images'
            : 'Remove the background from your image'}
        </p>
      </PanelSection>

      {/* AI Background - Single mode only */}
      <FeatureGate capability="background.ai">
        <PanelSection title="AI Generate">
          <div className="ai-prompt-section">
            <textarea
              placeholder="Describe the background you want..."
              className="text-input"
              rows={2}
            />
            <button className="action-button primary">
              <Sparkles size={16} />
              <span>Generate with AI</span>
            </button>
          </div>
        </PanelSection>
      </FeatureGate>
    </Panel>
  );
}
