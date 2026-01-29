/**
 * Main Editor Component
 *
 * The root component that assembles the entire editor UI.
 * Demonstrates the seamless mode switching architecture.
 */

import { Toolbar } from './toolbar/Toolbar';
import { Sidebar } from './Sidebar';
import { EditorCanvas } from './canvas/EditorCanvas';
import { useEditorMode } from '../contexts/EditorModeContext';

export function Editor() {
  const { mode } = useEditorMode();

  return (
    <div className={`editor editor-${mode}-mode`}>
      <Toolbar />

      <div className="editor-main">
        <Sidebar />
        <EditorCanvas />
      </div>

      {/* Mode transition indicator (visual feedback) */}
      <div className="mode-transition-indicator" aria-hidden="true" />
    </div>
  );
}
