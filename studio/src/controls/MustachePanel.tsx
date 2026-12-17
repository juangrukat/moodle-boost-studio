import React, { useState } from 'react';
import {
  DEFAULT_TEMPLATES,
  ThemeConfig,
  validateTemplateKey,
} from '../schema/themeConfig';

interface MustachePanelProps {
  config: ThemeConfig;
  selectedTemplate: string;
  onSelectTemplate: (key: string) => void;
  onUpdateTemplate: (key: string, content: string) => void;
  onResetTemplate: (key: string) => void;
  onAddTemplate: (key: string, content: string) => void;
  onDeleteTemplate: (key: string) => void;
}

export const MustachePanel: React.FC<MustachePanelProps> = ({
  config,
  selectedTemplate,
  onSelectTemplate,
  onUpdateTemplate,
  onResetTemplate,
  onAddTemplate,
  onDeleteTemplate,
}) => {
  const [newKey, setNewKey] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);

  const templateKeys = Object.keys(config.templates);
  const currentContent = config.templates[selectedTemplate] ?? '';
  const isBuiltIn = selectedTemplate in DEFAULT_TEMPLATES;
  const isModified = isBuiltIn && currentContent !== DEFAULT_TEMPLATES[selectedTemplate];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newKey.trim().replace(/\.mustache$/, '');
    const err = validateTemplateKey(cleaned);
    if (err) {
      setKeyError(err);
      return;
    }
    if (cleaned in config.templates) {
      setKeyError('That template already exists.');
      return;
    }
    setKeyError(null);
    onAddTemplate(
      cleaned,
      `{{!\n    @template ${cleaned}\n\n    Custom Moodle 5+ Mustache override.\n}}\n<div class="custom-override">\n    \n</div>\n`,
    );
    setNewKey('');
  };

  return (
    <div className="panel-stack">
      <div className="panel-section">
        <div className="section-label">Active Mustache Templates</div>
        <div className="template-list">
          {templateKeys.map((key) => {
            const builtIn = key in DEFAULT_TEMPLATES;
            const modified = builtIn && config.templates[key] !== DEFAULT_TEMPLATES[key];
            return (
              <button
                key={key}
                type="button"
                className={`template-chip ${selectedTemplate === key ? 'active' : ''}`}
                onClick={() => onSelectTemplate(key)}
              >
                <span className="mono">{key}</span>
                {!builtIn && <span className="pill pill-custom">new</span>}
                {modified && <span className="pill pill-mod">edited</span>}
              </button>
            );
          })}
        </div>
      </div>

      <form className="panel-section add-template-row" onSubmit={handleAdd}>
        <input
          type="text"
          className="text-input mono"
          placeholder="Add override (e.g. core/full_header)"
          value={newKey}
          onChange={(e) => {
            setNewKey(e.target.value);
            setKeyError(null);
          }}
        />
        <button type="submit" className="btn-secondary">
          + Add
        </button>
      </form>
      {keyError && <div className="inline-error">{keyError}</div>}

      <div className="panel-section editor-section">
        <div className="editor-header">
          <span className="mono small-muted">templates/{selectedTemplate}.mustache</span>
          <div className="editor-actions">
            {isBuiltIn && isModified && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onResetTemplate(selectedTemplate)}
              >
                Reset
              </button>
            )}
            {!isBuiltIn && (
              <button
                type="button"
                className="btn-ghost danger-text"
                onClick={() => onDeleteTemplate(selectedTemplate)}
              >
                Delete
              </button>
            )}
          </div>
        </div>

        <textarea
          className="code-editor"
          spellCheck={false}
          value={currentContent}
          onChange={(e) => onUpdateTemplate(selectedTemplate, e.target.value)}
        />

        <div className="hint-text">
          Supports Moodle helpers: <code>{'{{#str}} key, core {{/str}}'}</code>,{' '}
          <code>{'{{#pix}} icon, core, Alt {{/pix}}'}</code>, and partials like{' '}
          <code>{'{{> theme_boost/navbar}}'}</code>. Only edited/new templates are exported.
        </div>
      </div>
    </div>
  );
};
