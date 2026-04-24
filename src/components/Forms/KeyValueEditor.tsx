import { Plus, Trash2 } from 'lucide-react';
import type { KeyValuePair } from '../../types/workflow';

interface KeyValueEditorProps {
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
  label?: string;
}

export function KeyValueEditor({ pairs, onChange, label = 'Key-Value Pairs' }: KeyValueEditorProps) {
  const addPair = () => {
    onChange([...pairs, { key: '', value: '' }]);
  };

  const removePair = (index: number) => {
    onChange(pairs.filter((_, i) => i !== index));
  };

  const updatePair = (index: number, field: 'key' | 'value', val: string) => {
    const updated = pairs.map((pair, i) =>
      i === index ? { ...pair, [field]: val } : pair
    );
    onChange(updated);
  };

  return (
    <div className="kv-editor">
      <div className="kv-editor-header">
        <label className="form-label">{label}</label>
        <button type="button" className="btn-icon" onClick={addPair} title="Add pair">
          <Plus size={14} />
        </button>
      </div>
      {pairs.length === 0 && (
        <p className="kv-empty">No entries. Click + to add.</p>
      )}
      {pairs.map((pair, i) => (
        <div className="kv-row" key={i}>
          <input
            className="form-input kv-input"
            placeholder="Key"
            value={pair.key}
            onChange={(e) => updatePair(i, 'key', e.target.value)}
          />
          <input
            className="form-input kv-input"
            placeholder="Value"
            value={pair.value}
            onChange={(e) => updatePair(i, 'value', e.target.value)}
          />
          <button type="button" className="btn-icon btn-danger" onClick={() => removePair(i)}>
            <Trash2 size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
