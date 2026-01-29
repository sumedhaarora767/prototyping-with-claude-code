/**
 * Adjustments Panel
 *
 * Image adjustments - Single mode only.
 * These are layer-specific operations that apply to the selected image layer.
 */

import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorState } from '../../contexts/EditorStateContext';
import type { ImageLayer } from '../../types/editor';
import { DEFAULT_ADJUSTMENTS } from '../../types/editor';

export function AdjustmentsPanel() {
  const { selectedLayer, updateLayer } = useEditorState();

  // Only show for image layers
  const isImageLayer = selectedLayer?.type === 'image';
  const imageLayer = isImageLayer ? (selectedLayer as ImageLayer) : null;

  const handleAdjustment = (key: keyof typeof DEFAULT_ADJUSTMENTS, value: number) => {
    if (imageLayer) {
      updateLayer(imageLayer.id, {
        adjustments: {
          ...imageLayer.adjustments,
          [key]: value,
        },
      });
    }
  };

  const handleReset = () => {
    if (imageLayer) {
      updateLayer(imageLayer.id, {
        adjustments: { ...DEFAULT_ADJUSTMENTS },
      });
    }
  };

  const adjustments = imageLayer?.adjustments || DEFAULT_ADJUSTMENTS;

  return (
    <Panel
      id="adjustments"
      title="Adjustments"
      icon={<SlidersHorizontal size={18} />}
      requiredCapabilities={['adjust.brightness']}
    >
      {!isImageLayer ? (
        <PanelSection>
          <p className="helper-text">Select an image layer to adjust</p>
        </PanelSection>
      ) : (
        <>
          <PanelSection title="Light">
            <FeatureGate capability="adjust.brightness">
              <PanelRow label="Brightness">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.brightness}
                  onChange={(e) =>
                    handleAdjustment('brightness', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.brightness}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.contrast">
              <PanelRow label="Contrast">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.contrast}
                  onChange={(e) =>
                    handleAdjustment('contrast', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.contrast}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.exposure">
              <PanelRow label="Exposure">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.exposure}
                  onChange={(e) =>
                    handleAdjustment('exposure', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.exposure}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.highlights">
              <PanelRow label="Highlights">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.highlights}
                  onChange={(e) =>
                    handleAdjustment('highlights', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.highlights}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.shadows">
              <PanelRow label="Shadows">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.shadows}
                  onChange={(e) =>
                    handleAdjustment('shadows', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.shadows}</span>
              </PanelRow>
            </FeatureGate>
          </PanelSection>

          <PanelSection title="Color">
            <FeatureGate capability="adjust.saturation">
              <PanelRow label="Saturation">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.saturation}
                  onChange={(e) =>
                    handleAdjustment('saturation', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.saturation}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.vibrance">
              <PanelRow label="Vibrance">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.vibrance}
                  onChange={(e) =>
                    handleAdjustment('vibrance', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.vibrance}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.temperature">
              <PanelRow label="Temperature">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.temperature}
                  onChange={(e) =>
                    handleAdjustment('temperature', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.temperature}</span>
              </PanelRow>
            </FeatureGate>

            <FeatureGate capability="adjust.tint">
              <PanelRow label="Tint">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={adjustments.tint}
                  onChange={(e) =>
                    handleAdjustment('tint', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.tint}</span>
              </PanelRow>
            </FeatureGate>
          </PanelSection>

          <PanelSection title="Detail">
            <FeatureGate capability="adjust.sharpness">
              <PanelRow label="Sharpness">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={adjustments.sharpness}
                  onChange={(e) =>
                    handleAdjustment('sharpness', parseInt(e.target.value, 10))
                  }
                  className="slider-input"
                />
                <span className="slider-value">{adjustments.sharpness}</span>
              </PanelRow>
            </FeatureGate>
          </PanelSection>

          <PanelSection>
            <button className="action-button" onClick={handleReset}>
              <RotateCcw size={16} />
              <span>Reset All</span>
            </button>
          </PanelSection>
        </>
      )}
    </Panel>
  );
}
