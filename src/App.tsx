/**
 * Multi-Mode Image Editor Prototype
 *
 * This application demonstrates a seamless architecture for switching
 * between single image and batch editing modes.
 *
 * Architecture Overview:
 * - Capability-based system determines what's available per mode
 * - Panels adapt their UI based on current mode
 * - Same panel structure, different functionality
 * - Seamless transition without jarring UI changes
 */

import { EditorModeProvider, EditorStateProvider } from './contexts';
import { Editor } from './components/Editor';
import './App.css';

function App() {
  return (
    <EditorModeProvider initialMode="single">
      <EditorStateProvider>
        <Editor />
      </EditorStateProvider>
    </EditorModeProvider>
  );
}

export default App;
