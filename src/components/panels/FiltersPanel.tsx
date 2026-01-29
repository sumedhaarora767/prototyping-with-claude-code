/**
 * Filters Panel
 *
 * Preset and custom filters - Single mode only.
 * Layer-specific operations for the selected image.
 */

import { useState } from 'react';
import { Aperture } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorState } from '../../contexts/EditorStateContext';
import type { ImageLayer, ImageFilter } from '../../types/editor';

const PRESET_FILTERS: Array<{ id: string; name: string; preview: string }> = [
  { id: 'none', name: 'None', preview: 'linear-gradient(135deg, #f5f5f5, #e0e0e0)' },
  { id: 'vivid', name: 'Vivid', preview: 'linear-gradient(135deg, #ff6b6b, #feca57)' },
  { id: 'dramatic', name: 'Dramatic', preview: 'linear-gradient(135deg, #2c3e50, #3498db)' },
  { id: 'mono', name: 'Mono', preview: 'linear-gradient(135deg, #2d2d2d, #8e8e8e)' },
  { id: 'silvertone', name: 'Silvertone', preview: 'linear-gradient(135deg, #bdc3c7, #95a5a6)' },
  { id: 'noir', name: 'Noir', preview: 'linear-gradient(135deg, #000000, #434343)' },
  { id: 'warm', name: 'Warm', preview: 'linear-gradient(135deg, #f39c12, #e74c3c)' },
  { id: 'cool', name: 'Cool', preview: 'linear-gradient(135deg, #3498db, #2ecc71)' },
  { id: 'fade', name: 'Fade', preview: 'linear-gradient(135deg, #dfe6e9, #b2bec3)' },
  { id: 'vintage', name: 'Vintage', preview: 'linear-gradient(135deg, #d4a574, #c9a86c)' },
  { id: 'chrome', name: 'Chrome', preview: 'linear-gradient(135deg, #bdc3c7, #2c3e50)' },
  { id: 'process', name: 'Process', preview: 'linear-gradient(135deg, #9b59b6, #3498db)' },
];

export function FiltersPanel() {
  const { selectedLayer, updateLayer } = useEditorState();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [filterIntensity, setFilterIntensity] = useState(100);

  // Only show for image layers
  const isImageLayer = selectedLayer?.type === 'image';
  const imageLayer = isImageLayer ? (selectedLayer as ImageLayer) : null;

  const handleFilterSelect = (filterId: string) => {
    setActiveFilter(filterId);
    if (imageLayer && filterId !== 'none') {
      const filter: ImageFilter = {
        id: filterId,
        name: PRESET_FILTERS.find((f) => f.id === filterId)?.name || filterId,
        intensity: filterIntensity,
      };
      updateLayer(imageLayer.id, {
        filters: [filter],
      });
    } else if (imageLayer) {
      updateLayer(imageLayer.id, {
        filters: [],
      });
    }
  };

  const handleIntensityChange = (value: number) => {
    setFilterIntensity(value);
    if (imageLayer && activeFilter && activeFilter !== 'none') {
      const filter: ImageFilter = {
        id: activeFilter,
        name: PRESET_FILTERS.find((f) => f.id === activeFilter)?.name || activeFilter,
        intensity: value,
      };
      updateLayer(imageLayer.id, {
        filters: [filter],
      });
    }
  };

  return (
    <Panel
      id="filters"
      title="Filters"
      icon={<Aperture size={18} />}
      requiredCapabilities={['filter.presets']}
    >
      {!isImageLayer ? (
        <PanelSection>
          <p className="helper-text">Select an image layer to apply filters</p>
        </PanelSection>
      ) : (
        <>
          <FeatureGate capability="filter.presets">
            <PanelSection title="Presets">
              <div className="filter-grid">
                {PRESET_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    className={`filter-button ${activeFilter === filter.id ? 'active' : ''}`}
                    onClick={() => handleFilterSelect(filter.id)}
                  >
                    <div
                      className="filter-preview"
                      style={{ background: filter.preview }}
                    />
                    <span className="filter-name">{filter.name}</span>
                  </button>
                ))}
              </div>
            </PanelSection>
          </FeatureGate>

          {activeFilter && activeFilter !== 'none' && (
            <PanelSection title="Intensity">
              <PanelRow label="Amount">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={filterIntensity}
                  onChange={(e) => handleIntensityChange(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <span className="slider-value">{filterIntensity}%</span>
              </PanelRow>
            </PanelSection>
          )}

          <FeatureGate capability="filter.custom">
            <PanelSection title="Custom Filter">
              <button className="action-button">
                Create Custom Filter
              </button>
            </PanelSection>
          </FeatureGate>
        </>
      )}
    </Panel>
  );
}
