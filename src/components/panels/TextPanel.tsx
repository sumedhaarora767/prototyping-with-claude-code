/**
 * Text Panel
 *
 * Another key adaptive panel for seamless mode switching.
 *
 * Single Mode: Full text editing (font, size, color, curvature, effects, etc.)
 * Batch Mode: Watermark-only mode with preset positions
 */

import { useState } from 'react';
import { Type, AlignLeft, AlignCenter, AlignRight, Bold } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState, useLayerFactory } from '../../contexts/EditorStateContext';

const FONTS = [
  'Inter',
  'Arial',
  'Helvetica',
  'Georgia',
  'Times New Roman',
  'Courier New',
  'Comic Sans MS',
];

const WATERMARK_POSITIONS = [
  { id: 'top-left', name: 'Top Left' },
  { id: 'top-center', name: 'Top Center' },
  { id: 'top-right', name: 'Top Right' },
  { id: 'center', name: 'Center' },
  { id: 'bottom-left', name: 'Bottom Left' },
  { id: 'bottom-center', name: 'Bottom Center' },
  { id: 'bottom-right', name: 'Bottom Right' },
  { id: 'diagonal', name: 'Diagonal' },
];

export function TextPanel() {
  const { mode } = useEditorMode();
  const { addLayer } = useEditorState();
  const { createTextLayer } = useLayerFactory();

  // Text state (for new text)
  const [textContent, setTextContent] = useState('');
  const [font, setFont] = useState('Inter');
  const [fontSize, setFontSize] = useState(36);
  const [fontWeight, setFontWeight] = useState(400);
  const [color, setColor] = useState('#000000');
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('center');

  // Watermark-specific state
  const [watermarkText, setWatermarkText] = useState('');
  const [watermarkPosition, setWatermarkPosition] = useState('bottom-right');
  const [watermarkOpacity, setWatermarkOpacity] = useState(50);
  const [watermarkSize, setWatermarkSize] = useState(24);

  // Advanced text options (single mode only)
  const [curvature, setCurvature] = useState(0);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [backgroundColor, setBackgroundColor] = useState('');

  const handleAddText = () => {
    if (!textContent.trim()) return;
    createTextLayer(textContent, false);
    setTextContent('');
  };

  const handleAddWatermark = () => {
    if (!watermarkText.trim()) return;
    addLayer({
      id: '',
      type: 'watermark',
      name: 'Watermark',
      visible: true,
      locked: false,
      opacity: watermarkOpacity / 100,
      position: getWatermarkPosition(watermarkPosition),
      size: { width: 300, height: 50 },
      rotation: watermarkPosition === 'diagonal' ? -45 : 0,
      zIndex: 999,
      content: watermarkText,
      fontFamily: font,
      fontSize: watermarkSize,
      fontWeight: 400,
      color: '#ffffff',
      curvature: 0,
      letterSpacing: 0,
      lineHeight: 1.2,
      textAlign: 'center',
    });
    setWatermarkText('');
  };

  // Determine panel title based on mode
  const panelTitle = mode === 'batch' ? 'Watermark' : 'Text';

  return (
    <Panel
      id="text"
      title={panelTitle}
      batchTitle="Watermark"
      icon={<Type size={18} />}
      showModeBadge={true}
    >
      {/* Full text mode - Single mode only */}
      <FeatureGate capability="text.full">
        <PanelSection title="Add Text">
          <PanelRow>
            <textarea
              placeholder="Enter your text..."
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="text-input"
              rows={3}
            />
          </PanelRow>
          <button className="action-button" onClick={handleAddText}>
            Add Text
          </button>
        </PanelSection>

        {/* Font selection */}
        <PanelSection title="Font" capability="text.font">
          <PanelRow label="Family">
            <select
              value={font}
              onChange={(e) => setFont(e.target.value)}
              className="select-input"
            >
              {FONTS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </PanelRow>

          <PanelRow label="Size">
            <input
              type="number"
              min="8"
              max="200"
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
              className="number-input"
            />
          </PanelRow>

          <PanelRow label="Style">
            <div className="button-group">
              <button
                className={`style-button ${fontWeight >= 700 ? 'active' : ''}`}
                onClick={() => setFontWeight(fontWeight >= 700 ? 400 : 700)}
              >
                <Bold size={16} />
              </button>
            </div>
          </PanelRow>

          <PanelRow label="Align">
            <div className="button-group">
              <button
                className={`style-button ${textAlign === 'left' ? 'active' : ''}`}
                onClick={() => setTextAlign('left')}
              >
                <AlignLeft size={16} />
              </button>
              <button
                className={`style-button ${textAlign === 'center' ? 'active' : ''}`}
                onClick={() => setTextAlign('center')}
              >
                <AlignCenter size={16} />
              </button>
              <button
                className={`style-button ${textAlign === 'right' ? 'active' : ''}`}
                onClick={() => setTextAlign('right')}
              >
                <AlignRight size={16} />
              </button>
            </div>
          </PanelRow>
        </PanelSection>

        {/* Color */}
        <PanelSection title="Color" capability="text.color">
          <PanelRow label="Text Color">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="color-input"
            />
          </PanelRow>
        </PanelSection>

        {/* Background - Single mode only */}
        <PanelSection title="Background" capability="text.background">
          <PanelRow label="Color">
            <input
              type="color"
              value={backgroundColor || '#ffffff'}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className="color-input"
            />
            <button
              className="clear-button"
              onClick={() => setBackgroundColor('')}
            >
              Clear
            </button>
          </PanelRow>
        </PanelSection>

        {/* Curvature - Single mode only */}
        <PanelSection title="Curvature" capability="text.curvature">
          <PanelRow label="Curve">
            <input
              type="range"
              min="-100"
              max="100"
              value={curvature}
              onChange={(e) => setCurvature(parseInt(e.target.value, 10))}
              className="slider-input"
            />
            <span className="slider-value">{curvature}%</span>
          </PanelRow>
        </PanelSection>

        {/* Effects - Single mode only */}
        <PanelSection title="Effects" capability="text.effects">
          <PanelRow label="Letter Spacing">
            <input
              type="range"
              min="-10"
              max="20"
              value={letterSpacing}
              onChange={(e) => setLetterSpacing(parseInt(e.target.value, 10))}
              className="slider-input"
            />
            <span className="slider-value">{letterSpacing}px</span>
          </PanelRow>
        </PanelSection>
      </FeatureGate>

      {/* Watermark mode - Available in both, but primary in batch */}
      <FeatureGate capability="text.watermark">
        {mode === 'batch' && (
          <>
            <PanelSection title="Add Watermark">
              <PanelRow>
                <input
                  type="text"
                  placeholder="Enter watermark text..."
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="text-input-single"
                />
              </PanelRow>

              <PanelRow label="Position">
                <select
                  value={watermarkPosition}
                  onChange={(e) => setWatermarkPosition(e.target.value)}
                  className="select-input"
                >
                  {WATERMARK_POSITIONS.map((pos) => (
                    <option key={pos.id} value={pos.id}>
                      {pos.name}
                    </option>
                  ))}
                </select>
              </PanelRow>

              <PanelRow label="Font">
                <select
                  value={font}
                  onChange={(e) => setFont(e.target.value)}
                  className="select-input"
                >
                  {FONTS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </PanelRow>

              <PanelRow label="Size">
                <input
                  type="range"
                  min="12"
                  max="72"
                  value={watermarkSize}
                  onChange={(e) => setWatermarkSize(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <span className="slider-value">{watermarkSize}px</span>
              </PanelRow>

              <PanelRow label="Opacity">
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={watermarkOpacity}
                  onChange={(e) => setWatermarkOpacity(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <span className="slider-value">{watermarkOpacity}%</span>
              </PanelRow>

              <button className="action-button" onClick={handleAddWatermark}>
                Apply to All Images
              </button>
            </PanelSection>
          </>
        )}
      </FeatureGate>
    </Panel>
  );
}

// Helper to convert watermark position to coordinates
function getWatermarkPosition(preset: string): { x: number; y: number } {
  const positions: Record<string, { x: number; y: number }> = {
    'top-left': { x: 20, y: 30 },
    'top-center': { x: 150, y: 30 },
    'top-right': { x: 280, y: 30 },
    'center': { x: 150, y: 150 },
    'bottom-left': { x: 20, y: 280 },
    'bottom-center': { x: 150, y: 280 },
    'bottom-right': { x: 280, y: 280 },
    'diagonal': { x: 150, y: 150 },
  };
  return positions[preset] || positions['bottom-right'];
}
