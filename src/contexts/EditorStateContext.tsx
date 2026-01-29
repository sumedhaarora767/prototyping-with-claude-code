/**
 * Editor State Context
 *
 * Manages the editor state including layers, selection, canvas config,
 * and image items (for batch mode).
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type {
  AnyLayer,
  CanvasConfig,
  ImageItem,
  ImageLayer,
  TextLayer,
  BackgroundLayer,
} from '../types/editor';
import {
  DEFAULT_ADJUSTMENTS,
  DEFAULT_EFFECTS,
} from '../types/editor';

interface EditorStateContextValue {
  // Canvas
  canvas: CanvasConfig;
  setCanvas: (config: CanvasConfig) => void;

  // Layers
  layers: AnyLayer[];
  addLayer: (layer: AnyLayer) => void;
  updateLayer: (id: string, updates: Partial<AnyLayer>) => void;
  removeLayer: (id: string) => void;
  reorderLayers: (fromIndex: number, toIndex: number) => void;
  duplicateLayer: (id: string) => void;

  // Selection
  selectedLayerId: string | null;
  setSelectedLayerId: (id: string | null) => void;
  selectedLayer: AnyLayer | null;

  // Batch mode images
  images: ImageItem[];
  setImages: (images: ImageItem[]) => void;
  addImages: (images: ImageItem[]) => void;
  removeImage: (id: string) => void;
  selectImage: (id: string, selected: boolean) => void;
  selectAllImages: (selected: boolean) => void;
  selectedImages: ImageItem[];

  // Active panel
  activePanel: string | null;
  setActivePanel: (panel: string | null) => void;

  // Undo/Redo (simplified)
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
}

const EditorStateContext = createContext<EditorStateContextValue | undefined>(
  undefined
);

interface EditorStateProviderProps {
  children: ReactNode;
}

// Generate unique IDs
let idCounter = 0;
const generateId = () => `layer-${++idCounter}`;

// Default canvas configuration
const DEFAULT_CANVAS: CanvasConfig = {
  width: 1200,
  height: 1200,
  unit: 'px',
  dpi: 72,
};

// Create default background layer
const createDefaultBackground = (): BackgroundLayer => ({
  id: generateId(),
  type: 'background',
  name: 'Background',
  visible: true,
  locked: false,
  opacity: 1,
  position: { x: 0, y: 0 },
  size: { width: 1200, height: 1200 },
  rotation: 0,
  zIndex: 0,
  backgroundType: 'color',
  color: '#ffffff',
});

export function EditorStateProvider({ children }: EditorStateProviderProps) {
  // Canvas state
  const [canvas, setCanvas] = useState<CanvasConfig>(DEFAULT_CANVAS);

  // Layer state
  const [layers, setLayers] = useState<AnyLayer[]>([createDefaultBackground()]);
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);

  // Batch mode image state
  const [images, setImages] = useState<ImageItem[]>([]);

  // Active panel
  const [activePanel, setActivePanel] = useState<string | null>(null);

  // History for undo/redo (simplified)
  const [history, setHistory] = useState<AnyLayer[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Save state to history
  const saveToHistory = useCallback((newLayers: AnyLayer[]) => {
    setHistory((prev) => [...prev.slice(0, historyIndex + 1), newLayers]);
    setHistoryIndex((prev) => prev + 1);
  }, [historyIndex]);

  // Layer operations
  const addLayer = useCallback((layer: AnyLayer) => {
    setLayers((prev) => {
      const newLayers = [...prev, { ...layer, id: generateId(), zIndex: prev.length }];
      saveToHistory(newLayers);
      return newLayers;
    });
  }, [saveToHistory]);

  const updateLayer = useCallback((id: string, updates: Partial<AnyLayer>) => {
    setLayers((prev) => {
      const newLayers = prev.map((layer) =>
        layer.id === id ? { ...layer, ...updates } : layer
      ) as AnyLayer[];
      saveToHistory(newLayers);
      return newLayers;
    });
  }, [saveToHistory]);

  const removeLayer = useCallback((id: string) => {
    setLayers((prev) => {
      const newLayers = prev.filter((layer) => layer.id !== id);
      saveToHistory(newLayers);
      return newLayers;
    });
    setSelectedLayerId((prev) => (prev === id ? null : prev));
  }, [saveToHistory]);

  const reorderLayers = useCallback((fromIndex: number, toIndex: number) => {
    setLayers((prev) => {
      const newLayers = [...prev];
      const [removed] = newLayers.splice(fromIndex, 1);
      newLayers.splice(toIndex, 0, removed);
      // Update zIndex
      const reindexed = newLayers.map((layer, index) => ({
        ...layer,
        zIndex: index,
      })) as AnyLayer[];
      saveToHistory(reindexed);
      return reindexed;
    });
  }, [saveToHistory]);

  const duplicateLayer = useCallback((id: string) => {
    setLayers((prev) => {
      const layer = prev.find((l) => l.id === id);
      if (!layer) return prev;

      const duplicate = {
        ...layer,
        id: generateId(),
        name: `${layer.name} (copy)`,
        position: {
          x: layer.position.x + 20,
          y: layer.position.y + 20,
        },
        zIndex: prev.length,
      } as AnyLayer;

      const newLayers = [...prev, duplicate];
      saveToHistory(newLayers);
      return newLayers;
    });
  }, [saveToHistory]);

  // Get selected layer
  const selectedLayer = useMemo(() => {
    return layers.find((l) => l.id === selectedLayerId) ?? null;
  }, [layers, selectedLayerId]);

  // Image operations (batch mode)
  const addImages = useCallback((newImages: ImageItem[]) => {
    setImages((prev) => [...prev, ...newImages]);
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }, []);

  const selectImage = useCallback((id: string, selected: boolean) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, selected } : img))
    );
  }, []);

  const selectAllImages = useCallback((selected: boolean) => {
    setImages((prev) => prev.map((img) => ({ ...img, selected })));
  }, []);

  const selectedImages = useMemo(() => {
    return images.filter((img) => img.selected);
  }, [images]);

  // Undo/Redo
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const undo = useCallback(() => {
    if (canUndo) {
      setHistoryIndex((prev) => prev - 1);
      setLayers(history[historyIndex - 1]);
    }
  }, [canUndo, history, historyIndex]);

  const redo = useCallback(() => {
    if (canRedo) {
      setHistoryIndex((prev) => prev + 1);
      setLayers(history[historyIndex + 1]);
    }
  }, [canRedo, history, historyIndex]);

  const value = useMemo(
    () => ({
      canvas,
      setCanvas,
      layers,
      addLayer,
      updateLayer,
      removeLayer,
      reorderLayers,
      duplicateLayer,
      selectedLayerId,
      setSelectedLayerId,
      selectedLayer,
      images,
      setImages,
      addImages,
      removeImage,
      selectImage,
      selectAllImages,
      selectedImages,
      activePanel,
      setActivePanel,
      canUndo,
      canRedo,
      undo,
      redo,
    }),
    [
      canvas,
      layers,
      addLayer,
      updateLayer,
      removeLayer,
      reorderLayers,
      duplicateLayer,
      selectedLayerId,
      selectedLayer,
      images,
      addImages,
      removeImage,
      selectImage,
      selectAllImages,
      selectedImages,
      activePanel,
      canUndo,
      canRedo,
      undo,
      redo,
    ]
  );

  return (
    <EditorStateContext.Provider value={value}>
      {children}
    </EditorStateContext.Provider>
  );
}

export function useEditorState() {
  const context = useContext(EditorStateContext);
  if (!context) {
    throw new Error('useEditorState must be used within EditorStateProvider');
  }
  return context;
}

// Utility hook to create new layers
export function useLayerFactory() {
  const { addLayer } = useEditorState();

  const createImageLayer = useCallback(
    (src: string, name: string = 'Image') => {
      const layer: ImageLayer = {
        id: '',
        type: 'image',
        name,
        visible: true,
        locked: false,
        opacity: 1,
        position: { x: 100, y: 100 },
        size: { width: 400, height: 400 },
        rotation: 0,
        zIndex: 0,
        src,
        adjustments: { ...DEFAULT_ADJUSTMENTS },
        effects: { ...DEFAULT_EFFECTS },
        filters: [],
      };
      addLayer(layer);
    },
    [addLayer]
  );

  const createTextLayer = useCallback(
    (content: string, isWatermark: boolean = false) => {
      const layer: TextLayer = {
        id: '',
        type: isWatermark ? 'watermark' : 'text',
        name: isWatermark ? 'Watermark' : 'Text',
        visible: true,
        locked: false,
        opacity: isWatermark ? 0.5 : 1,
        position: { x: 200, y: 200 },
        size: { width: 300, height: 50 },
        rotation: 0,
        zIndex: 0,
        content,
        fontFamily: 'Inter',
        fontSize: isWatermark ? 24 : 36,
        fontWeight: 400,
        color: isWatermark ? '#ffffff' : '#000000',
        curvature: 0,
        letterSpacing: 0,
        lineHeight: 1.2,
        textAlign: 'center',
      };
      addLayer(layer);
    },
    [addLayer]
  );

  return {
    createImageLayer,
    createTextLayer,
  };
}
