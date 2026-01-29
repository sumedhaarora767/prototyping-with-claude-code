/**
 * Toolbar Component
 *
 * Main application toolbar with mode switch, undo/redo, and export.
 */

import { Undo2, Redo2, Download, Upload, ZoomIn, ZoomOut } from 'lucide-react';
import { ModeSwitch } from './ModeSwitch';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

export function Toolbar() {
  const { mode } = useEditorMode();
  const { canUndo, canRedo, undo, redo, setImages, images } = useEditorState();

  const handleUpload = () => {
    // Simulate file upload
    const newImages = [
      {
        id: `img-${Date.now()}`,
        src: `https://picsum.photos/800/800?random=${Date.now()}`,
        originalName: `image-${images.length + 1}.jpg`,
        thumbnail: `https://picsum.photos/100/100?random=${Date.now()}`,
        selected: true,
      },
    ];

    if (mode === 'batch') {
      setImages([...images, ...newImages]);
    } else {
      setImages(newImages);
    }
  };

  const handleExport = () => {
    console.log('Exporting...');
    alert(
      mode === 'batch'
        ? `Exporting ${images.length} images...`
        : 'Exporting image...'
    );
  };

  return (
    <header className="toolbar">
      <div className="toolbar-left">
        <div className="logo">
          <span className="logo-text">ImageEditor</span>
          <span className="logo-badge">{mode === 'single' ? 'Pro' : 'Batch'}</span>
        </div>
      </div>

      <div className="toolbar-center">
        <ModeSwitch />
      </div>

      <div className="toolbar-right">
        {/* Undo/Redo */}
        <div className="toolbar-group">
          <button
            className="toolbar-button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo"
          >
            <Undo2 size={18} />
          </button>
          <button
            className="toolbar-button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo"
          >
            <Redo2 size={18} />
          </button>
        </div>

        {/* Zoom controls (placeholder) */}
        <div className="toolbar-group">
          <button className="toolbar-button" title="Zoom out">
            <ZoomOut size={18} />
          </button>
          <span className="zoom-level">100%</span>
          <button className="toolbar-button" title="Zoom in">
            <ZoomIn size={18} />
          </button>
        </div>

        {/* Upload */}
        <button className="toolbar-button" onClick={handleUpload} title="Upload image">
          <Upload size={18} />
          <span className="button-text">Upload</span>
        </button>

        {/* Export */}
        <FeatureGate
          capability={mode === 'batch' ? 'export.batch' : 'export.single'}
        >
          <button
            className="toolbar-button primary"
            onClick={handleExport}
            title={mode === 'batch' ? 'Export all images' : 'Export image'}
          >
            <Download size={18} />
            <span className="button-text">
              {mode === 'batch' ? 'Export All' : 'Export'}
            </span>
          </button>
        </FeatureGate>
      </div>
    </header>
  );
}
