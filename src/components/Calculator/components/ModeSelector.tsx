import React from 'react';
import { PresetMode } from '../../../types';

interface ModeSelectorProps {
  currentMode: PresetMode;
  onModeChange: (mode: PresetMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  const groups: { title: string; rows: { key: PresetMode; label: string; description: string }[][] }[] = [
    {
      title: 'Manual',
      rows: [[{ key: 'custom', label: 'Custom', description: 'Add your own' }]],
    },
    {
      title: 'New Syllabus',
      rows: [
        [
          { key: 'Y1S1N', label: 'Y1S1 Only', description: 'Single semester' },
          { key: 'Y1S2N', label: 'Y1S2 Only', description: 'Single semester' },
          { key: 'Y2S1N', label: 'Y2S1 Only', description: 'Single semester' },
        ],
        [
          { key: 'Y1S2', label: 'Up to Y1S2', description: 'All semesters so far' },
          { key: 'Y2S1NAll', label: 'Up to Y2S1', description: 'All semesters so far' },
        ],
      ],
    },
    {
      title: 'Old Syllabus',
      rows: [
        [
          { key: 'Y1S1O', label: 'Y1S1 Only', description: 'Single semester' },
          { key: 'Y1S2O', label: 'Y1S2 Only', description: 'Single semester' },
          { key: 'Y2S1O', label: 'Y2S1 Only', description: 'Single semester' },
          { key: 'Y2S2O', label: 'Y2S2 Only', description: 'Single semester' },
          { key: 'Y3S1SE', label: 'Y3S1 SE', description: 'Single semester' },
          { key: 'Y3S2SE', label: 'Y3S2 SE', description: 'Single semester' },
        ],
        [
          { key: 'Y2S1', label: 'Up to Y2S1', description: 'All semesters so far' },
          { key: 'Y2S2', label: 'Up to Y2S2', description: 'All semesters so far' },
        ],
      ],
    },
  ];

  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-purple-300 mb-3">Select Mode</h3>
      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.title} role="group" aria-label={group.title} className="space-y-2">
            <h4 className="text-xs font-medium text-purple-300/80">{group.title}</h4>
            {group.rows.map((modes) => (
              <div key={modes[0].key} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {modes.map((mode) => (
                  <button
                    key={mode.key}
                    onClick={() => onModeChange(mode.key)}
                    className={`p-3 rounded-lg border transition-all text-sm ${
                      currentMode === mode.key
                        ? 'bg-purple-600/30 border-purple-400 text-white'
                        : 'bg-black/40 border-purple-500/30 text-purple-300 hover:bg-black/60 hover:border-purple-400/50'
                    }`}
                  >
                    <div className="font-medium">{mode.label}</div>
                    <div className="text-xs opacity-75 mt-1">{mode.description}</div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};