/**
 * Insert Panel
 *
 * This is a key adaptive panel that demonstrates the seamless mode switching.
 *
 * Single Mode: Full insert capabilities (shapes, images, logos, icons, etc.)
 * Batch Mode: Limited to logos only (for brand consistency across images)
 */

import { useState } from 'react';
import {
  PlusCircle,
  Square,
  Circle,
  Triangle,
  Image as ImageIcon,
  Stamp,
  Smile,
  Sparkles,
  Upload,
} from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

// Shape options for single mode
const SHAPES = [
  { id: 'rectangle', name: 'Rectangle', icon: <Square size={24} /> },
  { id: 'circle', name: 'Circle', icon: <Circle size={24} /> },
  { id: 'triangle', name: 'Triangle', icon: <Triangle size={24} /> },
];

// Preset logo positions for batch mode
const LOGO_POSITIONS = [
  { id: 'top-left', name: 'Top Left' },
  { id: 'top-right', name: 'Top Right' },
  { id: 'bottom-left', name: 'Bottom Left' },
  { id: 'bottom-right', name: 'Bottom Right' },
  { id: 'center', name: 'Center' },
];

export function InsertPanel() {
  const { mode } = useEditorMode();
  const { addLayer } = useEditorState();
  const [logoPosition, setLogoPosition] = useState('bottom-right');
  const [logoSize, setLogoSize] = useState(100);
  const [logoOpacity, setLogoOpacity] = useState(100);

  // Get the appropriate title based on mode
  const panelTitle = mode === 'batch' ? 'Add Logo' : 'Insert';

  const handleAddShape = (shapeType: string) => {
    addLayer({
      id: '',
      type: 'shape',
      name: `Shape (${shapeType})`,
      visible: true,
      locked: false,
      opacity: 1,
      position: { x: 100, y: 100 },
      size: { width: 150, height: 150 },
      rotation: 0,
      zIndex: 0,
      shapeType: shapeType as 'rectangle' | 'circle' | 'triangle',
      fill: '#3b82f6',
      stroke: '#1d4ed8',
      strokeWidth: 2,
      cornerRadius: shapeType === 'rectangle' ? 8 : undefined,
    });
  };

  const handleAddLogo = () => {
    addLayer({
      id: '',
      type: 'logo',
      name: 'Brand Logo',
      visible: true,
      locked: false,
      opacity: logoOpacity / 100,
      position: getPositionFromPreset(logoPosition),
      size: { width: logoSize, height: logoSize },
      rotation: 0,
      zIndex: 0,
      src: '/placeholder-logo.png',
      maintainAspectRatio: true,
    });
  };

  return (
    <Panel
      id="insert"
      title={panelTitle}
      batchTitle="Add Logo"
      icon={<PlusCircle size={18} />}
      showModeBadge={true}
    >
      {/* Shapes - Single mode only */}
      <FeatureGate capability="insert.shapes">
        <PanelSection title="Shapes">
          <div className="insert-grid">
            {SHAPES.map((shape) => (
              <button
                key={shape.id}
                className="insert-item"
                onClick={() => handleAddShape(shape.id)}
              >
                {shape.icon}
                <span>{shape.name}</span>
              </button>
            ))}
          </div>
        </PanelSection>
      </FeatureGate>

      {/* Images - Single mode only */}
      <FeatureGate capability="insert.images">
        <PanelSection title="Images">
          <button className="upload-button">
            <Upload size={18} />
            <span>Upload Image</span>
          </button>
          <div className="insert-grid">
            <button className="insert-item">
              <ImageIcon size={24} />
              <span>Stock Photos</span>
            </button>
          </div>
        </PanelSection>
      </FeatureGate>

      {/* Logos - Available in both modes, but different UI */}
      <FeatureGate capability="insert.logos">
        <PanelSection title={mode === 'batch' ? 'Brand Logo' : 'Logos'}>
          <button className="upload-button">
            <Stamp size={18} />
            <span>Upload Logo</span>
          </button>

          {/* In batch mode, show position and size controls */}
          {mode === 'batch' && (
            <>
              <PanelRow label="Position">
                <select
                  value={logoPosition}
                  onChange={(e) => setLogoPosition(e.target.value)}
                  className="select-input"
                >
                  {LOGO_POSITIONS.map((pos) => (
                    <option key={pos.id} value={pos.id}>
                      {pos.name}
                    </option>
                  ))}
                </select>
              </PanelRow>

              <PanelRow label="Size">
                <input
                  type="range"
                  min="20"
                  max="200"
                  value={logoSize}
                  onChange={(e) => setLogoSize(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <span className="slider-value">{logoSize}px</span>
              </PanelRow>

              <PanelRow label="Opacity">
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={logoOpacity}
                  onChange={(e) => setLogoOpacity(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <span className="slider-value">{logoOpacity}%</span>
              </PanelRow>

              <button className="action-button" onClick={handleAddLogo}>
                Apply to All Images
              </button>
            </>
          )}
        </PanelSection>
      </FeatureGate>

      {/* Icons - Single mode only */}
      <FeatureGate capability="insert.icons">
        <PanelSection title="Icons">
          <div className="insert-grid">
            <button className="insert-item">
              <Smile size={24} />
              <span>Emoji</span>
            </button>
            <button className="insert-item">
              <Sparkles size={24} />
              <span>Icons</span>
            </button>
          </div>
        </PanelSection>
      </FeatureGate>

      {/* Graphics - Single mode only */}
      <FeatureGate capability="insert.graphics">
        <PanelSection title="Graphics">
          <div className="insert-grid">
            <button className="insert-item">
              <Sparkles size={24} />
              <span>Decorations</span>
            </button>
          </div>
        </PanelSection>
      </FeatureGate>
    </Panel>
  );
}

// Helper to convert position preset to coordinates
function getPositionFromPreset(preset: string): { x: number; y: number } {
  const positions: Record<string, { x: number; y: number }> = {
    'top-left': { x: 20, y: 20 },
    'top-right': { x: 280, y: 20 },
    'bottom-left': { x: 20, y: 280 },
    'bottom-right': { x: 280, y: 280 },
    center: { x: 150, y: 150 },
  };
  return positions[preset] || positions['bottom-right'];
}
