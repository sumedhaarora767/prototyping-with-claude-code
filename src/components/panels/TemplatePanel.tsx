/**
 * Template Panel
 *
 * Template management - Available in both modes.
 * Save template is single-mode only.
 */

import { useState } from 'react';
import { LayoutTemplate, Save, Check } from 'lucide-react';
import { Panel, PanelSection } from './Panel';
import { FeatureGate } from '../common/FeatureGate';
import { useEditorMode } from '../../contexts/EditorModeContext';

const TEMPLATE_CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'ecommerce', name: 'E-commerce' },
  { id: 'social', name: 'Social Media' },
  { id: 'marketing', name: 'Marketing' },
];

const SAMPLE_TEMPLATES = [
  { id: '1', name: 'Product Shot', category: 'ecommerce', supportsBatch: true },
  { id: '2', name: 'Instagram Post', category: 'social', supportsBatch: true },
  { id: '3', name: 'Story Ad', category: 'marketing', supportsBatch: true },
  { id: '4', name: 'Custom Layout', category: 'marketing', supportsBatch: false },
  { id: '5', name: 'Hero Banner', category: 'marketing', supportsBatch: false },
  { id: '6', name: 'Profile Picture', category: 'social', supportsBatch: true },
];

export function TemplatePanel() {
  const { mode } = useEditorMode();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Filter templates based on mode
  const availableTemplates = SAMPLE_TEMPLATES.filter((t) => {
    const categoryMatch =
      selectedCategory === 'all' || t.category === selectedCategory;
    const modeMatch = mode === 'single' || t.supportsBatch;
    return categoryMatch && modeMatch;
  });

  const handleApplyTemplate = () => {
    if (selectedTemplate) {
      // Template application logic would go here
      console.log('Applying template:', selectedTemplate);
    }
  };

  return (
    <Panel
      id="template"
      title="Templates"
      icon={<LayoutTemplate size={18} />}
      requiredCapabilities={['template.apply']}
    >
      <PanelSection title="Categories">
        <div className="category-tabs">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </PanelSection>

      <PanelSection title="Templates">
        <div className="template-grid">
          {availableTemplates.map((template) => (
            <button
              key={template.id}
              className={`template-card ${selectedTemplate === template.id ? 'active' : ''}`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <div className="template-preview">
                <LayoutTemplate size={32} />
              </div>
              <span className="template-name">{template.name}</span>
              {template.supportsBatch && mode === 'batch' && (
                <span className="batch-badge">
                  <Check size={12} /> Batch
                </span>
              )}
            </button>
          ))}
        </div>

        {availableTemplates.length === 0 && (
          <p className="helper-text">No templates available for this category</p>
        )}
      </PanelSection>

      {selectedTemplate && (
        <PanelSection>
          <button className="action-button primary" onClick={handleApplyTemplate}>
            {mode === 'batch' ? 'Apply to All Images' : 'Apply Template'}
          </button>
        </PanelSection>
      )}

      {/* Save Template - Single mode only */}
      <FeatureGate capability="template.save">
        <PanelSection title="Save">
          <button className="action-button">
            <Save size={16} />
            <span>Save as Template</span>
          </button>
        </PanelSection>
      </FeatureGate>
    </Panel>
  );
}
