/**
 * Mode Switch Component
 *
 * Allows seamless switching between single and batch editing modes.
 * This is the key UI element for the mode-aware architecture.
 */

import { Image, Images, ArrowRightLeft } from 'lucide-react';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

export function ModeSwitch() {
  const { mode, setMode, setImageCount } = useEditorMode();
  const { images } = useEditorState();

  const handleModeChange = (newMode: 'single' | 'batch') => {
    setMode(newMode);
    if (newMode === 'single') {
      setImageCount(1);
    } else {
      setImageCount(images.length || 0);
    }
  };

  return (
    <div className="mode-switch">
      <button
        className={`mode-button ${mode === 'single' ? 'active' : ''}`}
        onClick={() => handleModeChange('single')}
        title="Single image editing mode"
      >
        <Image size={18} />
        <span>Single</span>
      </button>

      <div className="mode-divider">
        <ArrowRightLeft size={14} className="mode-arrow" />
      </div>

      <button
        className={`mode-button ${mode === 'batch' ? 'active' : ''}`}
        onClick={() => handleModeChange('batch')}
        title="Batch editing mode"
      >
        <Images size={18} />
        <span>Batch</span>
        {mode === 'batch' && images.length > 0 && (
          <span className="image-count">{images.length}</span>
        )}
      </button>
    </div>
  );
}
