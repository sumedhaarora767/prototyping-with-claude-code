/**
 * Editor Canvas Component
 *
 * The main canvas area that displays differently based on mode:
 * - Single mode: Shows single image with layer selection
 * - Batch mode: Shows grid of images with batch operations preview
 */

import { Upload, Image as ImageIcon, Plus, Check, X } from 'lucide-react';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';
import type { AnyLayer } from '../../types/editor';

export function EditorCanvas() {
  const { mode } = useEditorMode();
  const {
    canvas,
    layers,
    selectedLayerId,
    setSelectedLayerId,
    images,
    setImages,
    selectImage,
    selectAllImages,
    selectedImages,
  } = useEditorState();

  // Render single mode canvas
  const renderSingleModeCanvas = () => {
    const aspectRatio = canvas.width / canvas.height;

    return (
      <div className="canvas-single-mode">
        <div
          className="canvas-viewport"
          style={{
            aspectRatio: aspectRatio,
            maxWidth: '100%',
            maxHeight: '100%',
          }}
        >
          {/* Background layer */}
          {layers
            .filter((l) => l.type === 'background')
            .map((layer) => (
              <CanvasLayer key={layer.id} layer={layer} />
            ))}

          {/* Other layers */}
          {layers
            .filter((l) => l.type !== 'background')
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((layer) => (
              <CanvasLayer
                key={layer.id}
                layer={layer}
                isSelected={layer.id === selectedLayerId}
                onSelect={() => setSelectedLayerId(layer.id)}
              />
            ))}

          {/* Empty state */}
          {layers.filter((l) => l.type !== 'background').length === 0 && (
            <div className="canvas-empty-state">
              <Upload size={48} />
              <p>Drop an image here or use the Upload button</p>
            </div>
          )}
        </div>

        <div className="canvas-info">
          <span>
            {canvas.width} x {canvas.height} px
          </span>
        </div>
      </div>
    );
  };

  // Render batch mode canvas
  const renderBatchModeCanvas = () => {
    const handleAddImages = () => {
      // Simulate adding images
      const newImages = Array.from({ length: 3 }, (_, i) => ({
        id: `img-${Date.now()}-${i}`,
        src: `https://picsum.photos/400/400?random=${Date.now() + i}`,
        originalName: `image-${images.length + i + 1}.jpg`,
        thumbnail: `https://picsum.photos/100/100?random=${Date.now() + i}`,
        selected: true,
      }));
      setImages([...images, ...newImages]);
    };

    const handleRemoveImage = (id: string) => {
      setImages(images.filter((img) => img.id !== id));
    };

    return (
      <div className="canvas-batch-mode">
        {/* Selection controls */}
        <div className="batch-controls">
          <span className="batch-count">
            {selectedImages.length} of {images.length} selected
          </span>
          <button
            className="batch-select-btn"
            onClick={() => selectAllImages(selectedImages.length !== images.length)}
          >
            {selectedImages.length === images.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>

        {/* Image grid */}
        <div className="batch-grid">
          {images.map((image) => (
            <div
              key={image.id}
              className={`batch-image-card ${image.selected ? 'selected' : ''}`}
              onClick={() => selectImage(image.id, !image.selected)}
            >
              <div className="batch-image-preview">
                <img src={image.thumbnail} alt={image.originalName} />
                <div className="batch-image-overlay">
                  {image.selected ? (
                    <Check size={24} className="check-icon" />
                  ) : null}
                </div>
              </div>
              <div className="batch-image-info">
                <span className="batch-image-name">{image.originalName}</span>
                <button
                  className="batch-remove-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveImage(image.id);
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          ))}

          {/* Add more images */}
          <div className="batch-add-card" onClick={handleAddImages}>
            <Plus size={32} />
            <span>Add Images</span>
          </div>
        </div>

        {/* Empty state */}
        {images.length === 0 && (
          <div className="batch-empty-state">
            <ImageIcon size={64} />
            <h3>No images uploaded</h3>
            <p>Click "Add Images" to upload images for batch editing</p>
            <button className="action-button primary" onClick={handleAddImages}>
              <Upload size={18} />
              <span>Upload Images</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="editor-canvas">
      {mode === 'single' ? renderSingleModeCanvas() : renderBatchModeCanvas()}
    </div>
  );
}

// Individual layer renderer
interface CanvasLayerProps {
  layer: AnyLayer;
  isSelected?: boolean;
  onSelect?: () => void;
}

function CanvasLayer({ layer, isSelected, onSelect }: CanvasLayerProps) {
  if (!layer.visible) return null;

  const style: React.CSSProperties = {
    position: 'absolute',
    left: layer.position.x,
    top: layer.position.y,
    width: layer.size.width,
    height: layer.size.height,
    opacity: layer.opacity,
    transform: `rotate(${layer.rotation}deg)`,
    cursor: layer.locked ? 'not-allowed' : 'pointer',
    zIndex: layer.zIndex,
  };

  const renderLayerContent = () => {
    switch (layer.type) {
      case 'background':
        const bgLayer = layer;
        if (bgLayer.backgroundType === 'color') {
          return (
            <div
              style={{
                ...style,
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                backgroundColor: bgLayer.color || '#ffffff',
              }}
            />
          );
        }
        if (bgLayer.backgroundType === 'gradient' && bgLayer.gradient) {
          const gradientStyle = `linear-gradient(${bgLayer.gradient.angle}deg, ${bgLayer.gradient.stops
            .map((s) => `${s.color} ${s.position}%`)
            .join(', ')})`;
          return (
            <div
              style={{
                ...style,
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                background: gradientStyle,
              }}
            />
          );
        }
        return (
          <div
            style={{
              ...style,
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'transparent',
              backgroundImage:
                'repeating-conic-gradient(#ccc 0% 25%, transparent 0% 50%)',
              backgroundSize: '20px 20px',
            }}
          />
        );

      case 'image':
      case 'logo':
        return (
          <div
            style={style}
            className={`canvas-layer ${isSelected ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.();
            }}
          >
            <div className="layer-placeholder image-placeholder">
              <ImageIcon size={24} />
              <span>{layer.name}</span>
            </div>
            {isSelected && <div className="selection-handles" />}
          </div>
        );

      case 'text':
      case 'watermark':
        const textLayer = layer;
        return (
          <div
            style={{
              ...style,
              fontFamily: textLayer.fontFamily,
              fontSize: textLayer.fontSize,
              fontWeight: textLayer.fontWeight,
              color: textLayer.color,
              backgroundColor: textLayer.backgroundColor,
              textAlign: textLayer.textAlign,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            className={`canvas-layer text-layer ${isSelected ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.();
            }}
          >
            {textLayer.content || 'Text'}
            {isSelected && <div className="selection-handles" />}
          </div>
        );

      case 'shape':
        const shapeLayer = layer;
        return (
          <div
            style={{
              ...style,
              backgroundColor: shapeLayer.fill,
              border: `${shapeLayer.strokeWidth}px solid ${shapeLayer.stroke}`,
              borderRadius:
                shapeLayer.shapeType === 'circle'
                  ? '50%'
                  : shapeLayer.cornerRadius
                  ? `${shapeLayer.cornerRadius}px`
                  : 0,
            }}
            className={`canvas-layer shape-layer ${isSelected ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.();
            }}
          >
            {isSelected && <div className="selection-handles" />}
          </div>
        );

      case 'shadow':
        return (
          <div
            style={{
              ...style,
              backgroundColor: 'rgba(0,0,0,0.3)',
              filter: `blur(${layer.blur}px)`,
            }}
            className={`canvas-layer shadow-layer ${isSelected ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.();
            }}
          >
            <span>Shadow</span>
            {isSelected && <div className="selection-handles" />}
          </div>
        );

      default:
        return null;
    }
  };

  return renderLayerContent();
}
