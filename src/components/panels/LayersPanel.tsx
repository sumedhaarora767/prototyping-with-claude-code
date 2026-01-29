/**
 * Layers Panel
 *
 * Layer management - Single mode only.
 * Allows selecting, reordering, deleting layers.
 */

import type { ReactNode } from 'react';
import {
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Image as ImageIcon,
  Type,
  Square,
  Stamp,
  Cloudy,
  Palette,
} from 'lucide-react';
import { Panel, PanelSection } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorState } from '../../contexts/EditorStateContext';
import type { LayerType } from '../../types/editor';

// Icons for different layer types
const LAYER_ICONS: Record<LayerType, ReactNode> = {
  image: <ImageIcon size={14} />,
  text: <Type size={14} />,
  watermark: <Type size={14} />,
  shape: <Square size={14} />,
  logo: <Stamp size={14} />,
  shadow: <Cloudy size={14} />,
  background: <Palette size={14} />,
};

export function LayersPanel() {
  const {
    layers,
    selectedLayerId,
    setSelectedLayerId,
    updateLayer,
    removeLayer,
    reorderLayers,
    duplicateLayer,
  } = useEditorState();

  // Sort layers by zIndex (descending for display)
  const sortedLayers = [...layers].sort((a, b) => b.zIndex - a.zIndex);

  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const layerIndex = layers.findIndex((l) => l.id === sortedLayers[index].id);
      const targetIndex = layers.findIndex((l) => l.id === sortedLayers[index - 1].id);
      reorderLayers(layerIndex, targetIndex);
    }
  };

  const handleMoveDown = (index: number) => {
    if (index < sortedLayers.length - 1) {
      const layerIndex = layers.findIndex((l) => l.id === sortedLayers[index].id);
      const targetIndex = layers.findIndex((l) => l.id === sortedLayers[index + 1].id);
      reorderLayers(layerIndex, targetIndex);
    }
  };

  return (
    <Panel
      id="layers"
      title="Layers"
      icon={<Layers size={18} />}
      requiredCapabilities={['layer.select']}
    >
      <PanelSection>
        <div className="layers-list">
          {sortedLayers.map((layer) => (
            <div
              key={layer.id}
              className={`layer-item ${selectedLayerId === layer.id ? 'selected' : ''} ${
                layer.locked ? 'locked' : ''
              }`}
              onClick={() => setSelectedLayerId(layer.id)}
            >
              <div className="layer-info">
                <span className="layer-type-icon">{LAYER_ICONS[layer.type]}</span>
                <span className="layer-name">{layer.name}</span>
              </div>

              <div className="layer-actions">
                {/* Visibility toggle */}
                <FeatureGate capability="layer.visibility">
                  <button
                    className="layer-action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateLayer(layer.id, { visible: !layer.visible });
                    }}
                    title={layer.visible ? 'Hide layer' : 'Show layer'}
                  >
                    {layer.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                </FeatureGate>

                {/* Lock toggle */}
                <FeatureGate capability="layer.lock">
                  <button
                    className="layer-action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateLayer(layer.id, { locked: !layer.locked });
                    }}
                    title={layer.locked ? 'Unlock layer' : 'Lock layer'}
                  >
                    {layer.locked ? <Lock size={14} /> : <Unlock size={14} />}
                  </button>
                </FeatureGate>
              </div>
            </div>
          ))}
        </div>
      </PanelSection>

      {selectedLayerId && (
        <PanelSection title="Layer Actions">
          <div className="layer-action-buttons">
            <FeatureGate capability="layer.reorder">
              <button
                className="action-btn"
                onClick={() => {
                  const index = sortedLayers.findIndex((l) => l.id === selectedLayerId);
                  handleMoveUp(index);
                }}
                title="Move up"
              >
                <ChevronUp size={16} />
              </button>
              <button
                className="action-btn"
                onClick={() => {
                  const index = sortedLayers.findIndex((l) => l.id === selectedLayerId);
                  handleMoveDown(index);
                }}
                title="Move down"
              >
                <ChevronDown size={16} />
              </button>
            </FeatureGate>

            <FeatureGate capability="layer.duplicate">
              <button
                className="action-btn"
                onClick={() => duplicateLayer(selectedLayerId)}
                title="Duplicate layer"
              >
                <Copy size={16} />
              </button>
            </FeatureGate>

            <FeatureGate capability="layer.delete">
              <button
                className="action-btn danger"
                onClick={() => removeLayer(selectedLayerId)}
                title="Delete layer"
              >
                <Trash2 size={16} />
              </button>
            </FeatureGate>
          </div>
        </PanelSection>
      )}

      {/* Opacity control */}
      <FeatureGate capability="layer.opacity">
        {selectedLayerId && (
          <PanelSection title="Opacity">
            <div className="opacity-control">
              <input
                type="range"
                min="0"
                max="100"
                value={(layers.find((l) => l.id === selectedLayerId)?.opacity ?? 1) * 100}
                onChange={(e) =>
                  updateLayer(selectedLayerId, {
                    opacity: parseInt(e.target.value, 10) / 100,
                  })
                }
                className="slider-input"
              />
              <span className="slider-value">
                {Math.round(
                  (layers.find((l) => l.id === selectedLayerId)?.opacity ?? 1) * 100
                )}
                %
              </span>
            </div>
          </PanelSection>
        )}
      </FeatureGate>
    </Panel>
  );
}
