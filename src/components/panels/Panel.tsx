/**
 * Base Panel Component
 *
 * Provides the foundation for all editor panels with consistent
 * styling and capability-aware behavior.
 */

import { useState, type ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { Capability } from '../../capabilities/types';
import { useEditorMode } from '../../contexts/EditorModeContext';
import { useEditorState } from '../../contexts/EditorStateContext';

interface PanelProps {
  id: string;
  title: string;
  // Optional mode-specific title
  batchTitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  // Capabilities needed to show this panel
  requiredCapabilities?: Capability[];
  // Show a badge indicating mode-specific behavior
  showModeBadge?: boolean;
}

export function Panel({
  id,
  title,
  batchTitle,
  icon,
  children,
  requiredCapabilities = [],
  showModeBadge = false,
}: PanelProps) {
  const { mode, hasCapability } = useEditorMode();
  const { activePanel, setActivePanel } = useEditorState();

  // Check if panel should be shown based on capabilities
  const shouldShow =
    requiredCapabilities.length === 0 ||
    requiredCapabilities.some(hasCapability);

  if (!shouldShow) {
    return null;
  }

  const isActive = activePanel === id;
  const displayTitle = mode === 'batch' && batchTitle ? batchTitle : title;

  return (
    <div className={`panel ${isActive ? 'panel-active' : ''}`} data-panel-id={id}>
      <div className="panel-header" onClick={() => setActivePanel(isActive ? null : id)}>
        {icon && <span className="panel-icon">{icon}</span>}
        <span className="panel-title">{displayTitle}</span>
        {showModeBadge && (
          <span className={`panel-mode-badge panel-mode-badge-${mode}`}>
            {mode === 'single' ? 'Full' : 'Limited'}
          </span>
        )}
        <ChevronLeft
          className={`panel-chevron ${isActive ? 'panel-chevron-open' : ''}`}
          size={16}
        />
      </div>
      {isActive && <div className="panel-content">{children}</div>}
    </div>
  );
}

// Section within a panel
interface PanelSectionProps {
  title?: string;
  children: ReactNode;
  capability?: Capability;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

export function PanelSection({
  title,
  children,
  capability,
  collapsible = false,
  defaultCollapsed = false,
}: PanelSectionProps) {
  const { hasCapability } = useEditorMode();
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  if (capability && !hasCapability(capability)) {
    return null;
  }

  return (
    <div className="panel-section">
      {title && (
        <div
          className={`panel-section-header ${collapsible ? 'collapsible' : ''}`}
          onClick={() => collapsible && setCollapsed(!collapsed)}
        >
          <span className="panel-section-title">{title}</span>
          {collapsible && (
            <ChevronLeft
              className={`panel-section-chevron ${!collapsed ? 'open' : ''}`}
              size={14}
            />
          )}
        </div>
      )}
      {(!collapsible || !collapsed) && (
        <div className="panel-section-content">{children}</div>
      )}
    </div>
  );
}

// Row within a section
interface PanelRowProps {
  label?: string;
  children: ReactNode;
  capability?: Capability;
}

export function PanelRow({ label, children, capability }: PanelRowProps) {
  const { hasCapability } = useEditorMode();

  if (capability && !hasCapability(capability)) {
    return null;
  }

  return (
    <div className="panel-row">
      {label && <label className="panel-row-label">{label}</label>}
      <div className="panel-row-content">{children}</div>
    </div>
  );
}
