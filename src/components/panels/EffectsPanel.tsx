/**
 * Effects Panel
 *
 * Image effects - Single mode only.
 * Layer-specific operations for blur, noise, vignette, etc.
 */

import { Wand2, RotateCcw } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorState } from '../../contexts/EditorStateContext';
import type { ImageLayer } from '../../types/editor';
import { DEFAULT_EFFECTS } from '../../types/editor';

export function EffectsPanel() {
  const { selectedLayer, updateLayer } = useEditorState();

  // Only show for image layers
  const isImageLayer = selectedLayer?.type === 'image';
  const imageLayer = isImageLayer ? (selectedLayer as ImageLayer) : null;

  const handleEffect = (key: keyof typeof DEFAULT_EFFECTS, value: number) => {
    if (imageLayer) {
      updateLayer(imageLayer.id, {
        effects: {
          ...imageLayer.effects,
          [key]: value,
        },
      });
    }
  };

  const handleReset = () => {
    if (imageLayer) {
      updateLayer(imageLayer.id, {
        effects: { ...DEFAULT_EFFECTS },
      });
    }
  };

  const effects = imageLayer?.effects || DEFAULT_EFFECTS;

  return (
    <Panel
      id="effects"
      title="Effects"
      icon={<Wand2 size={18} />}
      requiredCapabilities={['effect.blur']}
    >
      {!isImageLayer ? (
        <PanelSection>
          <p className="helper-text">Select an image layer to apply effects</p>
        </PanelSection>
      ) : (
        <>
          <PanelSection title="Blur & Focus">
            <FeatureGate capability="effect.blur">
              <PanelRow label="Blur">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.blur}
                  onChange={(e) =>
                    handleEffect('blur', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{effects.blur}</span>
              </PanelRow>
            </FeatureGate>
          </PanelSection>

          <PanelSection title="Stylize">
            <FeatureGate capability="effect.noise">
              <PanelRow label="Noise">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.noise}
                  onChange={(e) =>
                    handleEffect('noise', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{effects.noise}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="effect.grain">
              <PanelRow label="Grain">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.grain}
                  onChange={(e) =>
                    handleEffect('grain', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{effects.grain}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="effect.vignette">
              <PanelRow label="Vignette">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={effects.vignette}
                  onChange={(e) =>
                    handleEffect('vignette', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{effects.vignette}</span>
              </PanelRow>
            </FeatureGate>
          </PanelSection>

          <FeatureGate capability="effect.texture">
            <PanelSection title="Texture">
              <div className="texture-grid">
                {['Paper', 'Canvas', 'Film', 'Concrete', 'Wood'].map((texture) => (
                  <button key={texture} className="texture-button">
                    {texture}
                  </button>
                ))}
              </div>
            </PanelSection>
          </FeatureGate>

          <PanelSection>
            <button className="action-button" onClick={handleReset}>
              <RotateCcw size={16} />
              <span>Reset Effects</span>
            </button>
          </PanelSection>
        </>
      )}
    </Panel>
  );
}
