/**
 * Canvas Panel
 *
 * Allows resizing the canvas and applying presets.
 * Available in both single and batch modes.
 */

import { useState, type ReactNode } from 'react';
import { Maximize, Square, Smartphone, Monitor, Image as ImageIcon } from 'lucide-react';
import { Panel, PanelSection, PanelRow } from './Panel';
import { useEditorState } from '../../contexts/EditorStateContext';

const CANVAS_PRESETS: Array<{ name: string; width: number; height: number; icon: ReactNode }> = [
  { name: 'Square', width: 1080, height: 1080, icon: <Square size={16} /> },
  { name: 'Portrait', width: 1080, height: 1350, icon: <Smartphone size={16} /> },
  { name: 'Landscape', width: 1920, height: 1080, icon: <Monitor size={16} /> },
  { name: 'Story', width: 1080, height: 1920, icon: <Smartphone size={16} /> },
  { name: 'Banner', width: 1200, height: 628, icon: <ImageIcon size={16} /> },
];

export function CanvasPanel() {
  const { canvas, setCanvas } = useEditorState();
  const [customWidth, setCustomWidth] = useState(canvas.width.toString());
  const [customHeight, setCustomHeight] = useState(canvas.height.toString());

  const handlePresetClick = (preset: typeof CANVAS_PRESETS[0]) => {
    setCanvas({ ...canvas, width: preset.width, height: preset.height });
    setCustomWidth(preset.width.toString());
    setCustomHeight(preset.height.toString());
  };

  const handleCustomSize = () => {
    const width = parseInt(customWidth, 10);
    const height = parseInt(customHeight, 10);
    if (width > 0 && height > 0) {
      setCanvas({ ...canvas, width, height });
    }
  };

  const handleSwapDimensions = () => {
    setCanvas({ ...canvas, width: canvas.height, height: canvas.width });
    setCustomWidth(canvas.height.toString());
    setCustomHeight(canvas.width.toString());
  };

  return (
    <Panel
      id="canvas"
      title="Canvas Size"
      icon={<Maximize size={18} />}
      requiredCapabilities={['canvas.resize']}
    >
      <PanelSection title="Presets" capability="canvas.presets">
        <div className="preset-grid">
          {CANVAS_PRESETS.map((preset) => (
            <button
              key={preset.name}
              className={`preset-button ${
                canvas.width === preset.width && canvas.height === preset.height
                  ? 'preset-button-active'
                  : ''
              }`}
              onClick={() => handlePresetClick(preset)}
            >
              {preset.icon}
              <span>{preset.name}</span>
              <span className="preset-size">
                {preset.width}x{preset.height}
              </span>
            </button>
          ))}
        </div>
      </PanelSection>

      <PanelSection title="Custom Size" capability="canvas.customSize">
        <div className="custom-size-inputs">
          <PanelRow label="Width">
            <input
              type="number"
              value={customWidth}
              onChange={(e) => setCustomWidth(e.target.value)}
              onBlur={handleCustomSize}
              className="size-input"
            />
            <span className="unit-label">px</span>
          </PanelRow>
          <PanelRow label="Height">
            <input
              type="number"
              value={customHeight}
              onChange={(e) => setCustomHeight(e.target.value)}
              onBlur={handleCustomSize}
              className="size-input"
            />
            <span className="unit-label">px</span>
          </PanelRow>
          <button className="swap-button" onClick={handleSwapDimensions}>
            Swap Dimensions
          </button>
        </div>
      </PanelSection>

      <PanelSection title="Current">
        <div className="current-size">
          <span>
            {canvas.width} x {canvas.height} px
          </span>
        </div>
      </PanelSection>
    </Panel>
  );
}
