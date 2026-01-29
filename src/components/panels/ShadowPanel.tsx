/**
 * Shadow Panel
 *
 * AI Shadow controls available in both modes.
 * Adds shadows as separate layers.
 */

import { useState } from 'react';
import { Cloudy, Sparkles } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

const SHADOW_TYPES = [
  { id: 'natural', name: 'Natural', description: 'Realistic ground shadow' },
  { id: 'drop', name: 'Drop Shadow', description: 'Classic drop shadow' },
  { id: 'reflection', name: 'Reflection', description: 'Mirror reflection effect' },
];

export function ShadowPanel() {
  const { mode } = useEditorMode();
  const { addLayer } = useEditorState();

  const [shadowType, setShadowType] = useState<'natural' | 'drop' | 'reflection'>('natural');
  const [intensity, setIntensity] = useState(50);
  const [blur, setBlur] = useState(20);
  const [angle, setAngle] = useState(45);
  const [distance, setDistance] = useState(10);

  const handleAddShadow = () => {
    addLayer({
      id: '',
      type: 'shadow',
      name: `AI Shadow (${shadowType})`,
      visible: true,
      locked: false,
      opacity: intensity / 100,
      position: { x: 0, y: 0 },
      size: { width: 400, height: 400 },
      rotation: 0,
      zIndex: 1,
      shadowType,
      intensity,
      blur,
      angle,
      distance,
    });
  };

  return (
    <Panel
      id="shadow"
      title="AI Shadow"
      icon={<Cloudy size={18} />}
      requiredCapabilities={['shadow.ai']}
    >
      <PanelSection title="Shadow Type">
        <div className="shadow-type-grid">
          {SHADOW_TYPES.map((type) => (
            <button
              key={type.id}
              className={`shadow-type-button ${shadowType === type.id ? 'active' : ''}`}
              onClick={() => setShadowType(type.id as 'natural' | 'drop' | 'reflection')}
            >
              <span className="shadow-type-name">{type.name}</span>
              <span className="shadow-type-desc">{type.description}</span>
            </button>
          ))}
        </div>
      </PanelSection>

      <PanelSection title="Settings">
        <PanelRow label="Intensity">
          <input
            type="range"
            min="10"
            max="100"
            value={intensity}
            onChange={(e) => setIntensity(parseInt(e.target.value, 10))}
            className="slider-input"
          />
          <span className="slider-value">{intensity}%</span>
        </PanelRow>

        <PanelRow label="Blur">
          <input
            type="range"
            min="0"
            max="50"
            value={blur}
            onChange={(e) => setBlur(parseInt(e.target.value, 10))}
            className="slider-input"
          />
          <span className="slider-value">{blur}px</span>
        </PanelRow>

        {shadowType === 'drop' && (
          <>
            <PanelRow label="Angle">
              <input
                type="range"
                min="0"
                max="360"
                value={angle}
                onChange={(e) => setAngle(parseInt(e.target.value, 10))}
                className="slider-input"
              />
              <span className="slider-value">{angle}°</span>
            </PanelRow>

            <PanelRow label="Distance">
              <input
                type="range"
                min="0"
                max="50"
                value={distance}
                onChange={(e) => setDistance(parseInt(e.target.value, 10))}
                className="slider-input"
              />
              <span className="slider-value">{distance}px</span>
            </PanelRow>
          </>
        )}
      </PanelSection>

      <PanelSection>
        <button className="action-button primary" onClick={handleAddShadow}>
          <Sparkles size={16} />
          <span>
            {mode === 'batch' ? 'Apply to All Images' : 'Generate Shadow'}
          </span>
        </button>
        <p className="helper-text">
          AI will analyze your {mode === 'batch' ? 'images' : 'image'} and generate
          realistic shadows
        </p>
      </PanelSection>
    </Panel>
  );
}
