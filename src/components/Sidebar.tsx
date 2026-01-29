/**
 * Sidebar Component
 *
 * Contains all the editing panels organized by function.
 * Panels automatically show/hide based on capabilities in the current mode.
 */

import { useEditorMode } from '../contexts/EditorModeContext';
import {
  CanvasPanel,
  TemplatePanel,
  BackgroundPanel,
  ShadowPanel,
  InsertPanel,
  TextPanel,
  AdjustmentsPanel,
  EffectsPanel,
  FiltersPanel,
  LayersPanel,
} from './panels';

export function Sidebar() {
  const { mode } = useEditorMode();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">
          {mode === 'single' ? 'Edit Tools' : 'Batch Tools'}
        </h2>
        <span className="mode-indicator">
          {mode === 'single' ? 'Single Image' : 'Multiple Images'}
        </span>
      </div>

      <div className="sidebar-content">
        {/* Section: Canvas & Layout */}
        <div className="panel-group">
          <h3 className="panel-group-title">Canvas & Layout</h3>
          <CanvasPanel />
          <TemplatePanel />
        </div>

        {/* Section: Background & Effects */}
        <div className="panel-group">
          <h3 className="panel-group-title">Background & Shadow</h3>
          <BackgroundPanel />
          <ShadowPanel />
        </div>

        {/* Section: Insert & Text - Adaptive panels */}
        <div className="panel-group">
          <h3 className="panel-group-title">
            {mode === 'single' ? 'Add Elements' : 'Branding'}
          </h3>
          <InsertPanel />
          <TextPanel />
        </div>

        {/* Section: Image Adjustments - Single mode only */}
        {mode === 'single' && (
          <div className="panel-group">
            <h3 className="panel-group-title">Image Adjustments</h3>
            <AdjustmentsPanel />
            <EffectsPanel />
            <FiltersPanel />
          </div>
        )}

        {/* Section: Layers - Single mode only */}
        {mode === 'single' && (
          <div className="panel-group">
            <h3 className="panel-group-title">Layers</h3>
            <LayersPanel />
          </div>
        )}

        {/* Batch mode info */}
        {mode === 'batch' && (
          <div className="batch-info-panel">
            <h4>Batch Mode</h4>
            <p>
              In batch mode, you can apply consistent edits across multiple images.
              Layer-specific adjustments are available in single image mode.
            </p>
            <ul>
              <li>Add logos to all images</li>
              <li>Apply watermarks</li>
              <li>Change backgrounds</li>
              <li>Add AI shadows</li>
              <li>Apply templates</li>
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
