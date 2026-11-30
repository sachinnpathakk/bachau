import React, { useState } from 'react';
import { AppData, TaskItem } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { CheckSquare, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TaskChecklistProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const TaskChecklist: React.FC<TaskChecklistProps> = ({ data, setData }) => {
  const [newText, setNewText] = useState('');
  const [priority, setPriority] = useState<TaskItem['priority']>('p1');
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleToggle = (id: string) => {
    setData(prev => {
      const updated = prev.tasks.map(t => {
        if (t.id === id) {
          const nextState = !t.completed;
          if (nextState) {
            if (prev.soundEnabled) sounds.playSuccessChime();
          } else {
            if (prev.soundEnabled) sounds.playKeyClick();
          }
          return {
            ...t,
            completed: nextState,
            completedAt: nextState ? Date.now() : undefined
          };
        }
        return t;
      });

      // If all tasks are completed, trigger celebration confetti!
      const allDone = updated.length > 0 && updated.every(t => t.completed);
      if (allDone) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      return { ...prev, tasks: updated };
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newTask: TaskItem = {
      id: 'task-' + Date.now(),
      text: newText.trim(),
      completed: false,
      priority,
      createdAt: Date.now()
    };

    if (data.soundEnabled) sounds.playKeyClick();

    setData(prev => ({
      ...prev,
      tasks: [newTask, ...prev.tasks]
    }));

    setNewText('');
  };

  const handleDelete = (id: string) => {
    if (data.soundEnabled) sounds.playKeyClick();
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== id)
    }));
  };

  const completedCount = data.tasks.filter(t => t.completed).length;
  const totalCount = data.tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const priorityLabels: Record<string, { label: string; class: string }> = {
    'p1': { 
      label: 'P1 Urgent', 
      class: isLight ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
    },
    'p2': { 
      label: 'P2 Medium', 
      class: isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
    },
    'p3': { 
      label: 'P3 Backlog', 
      class: isLight ? 'bg-blue-100 text-blue-800 border-blue-300' : 'bg-blue-500/20 text-blue-300 border-blue-500/30' 
    }
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg flex flex-col justify-between`}>
      <div>
        <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'} mb-3`}>
          <div className="flex items-center gap-2">
            <CheckSquare className={`w-4 h-4 ${theme.accentText}`} />
            <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
              Daily Focused To-Do
            </h2>
          </div>
          <span className={`text-xs font-mono ${theme.secondaryText}`}>
            {completedCount}/{totalCount} completed ({completionRate}%)
          </span>
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="flex gap-2 mb-3">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Add essential task..."
            className={`flex-1 ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/30 text-white border-white/10 placeholder-neutral-500'} border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-emerald-500`}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskItem['priority'])}
            className={`${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300' : 'bg-black/30 text-neutral-300 border-white/10'} border rounded-lg px-2 py-2 font-mono text-xs focus:outline-none cursor-pointer`}
          >
            <option value="p1">P1</option>
            <option value="p2">P2</option>
            <option value="p3">P3</option>
          </select>
          <button
            type="submit"
            className={`${theme.accentBg} text-black font-mono font-bold text-xs px-3 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center cursor-pointer`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Task List */}
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {data.tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleToggle(task.id)}
              className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer group ${
                task.completed
                  ? (isLight ? 'bg-neutral-100/60 border-neutral-200 opacity-60' : 'bg-black/10 border-white/5 opacity-60')
                  : (isLight ? 'bg-neutral-50 border-neutral-200 hover:border-emerald-500/60 shadow-xs' : 'bg-black/30 border-white/10 hover:border-amber-400/40')
              }`}
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0 mr-2">
                <button
                  type="button"
                  className="flex-shrink-0 text-neutral-400 group-hover:text-emerald-500 transition-colors"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                </button>
                <span
                  className={`text-xs font-mono truncate ${
                    task.completed 
                      ? 'line-through text-neutral-400' 
                      : (isLight ? 'text-neutral-900 font-medium' : 'text-neutral-200')
                  }`}
                >
                  {task.text}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${priorityLabels[task.priority]?.class}`}>
                  {task.priority.toUpperCase()}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(task.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 text-neutral-400 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Footer */}
      <div className={`pt-3 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'} mt-3`}>
        <div className={`w-full ${isLight ? 'bg-neutral-200' : 'bg-black/40'} h-1.5 rounded-full overflow-hidden`}>
          <div
            className={`h-full rounded-full transition-all duration-300 ${theme.accentBg}`}
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  );
};
