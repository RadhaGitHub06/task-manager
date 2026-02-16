import { useState, useEffect } from 'react';
import type { Task, TaskInput, Priority } from '../types/task';
import { Button, Input, Card } from './index';

interface TaskModalProps {
  isOpen: boolean;
  task?: Task;
  onClose: () => void;
  onSave: (input: TaskInput) => void;
  onDelete?: (id: string) => void;
}

export const TaskModal = ({ isOpen, task, onClose, onSave, onDelete }: TaskModalProps) => {
  const [formData, setFormData] = useState<TaskInput>({
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: null,
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate,
        tags: [...task.tags],
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: null,
        tags: [],
      });
    }
    setTagInput('');
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }
    onSave(formData);
    onClose();
  };

  const addTag = () => {
    const newTag = tagInput.trim().toLowerCase();
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag],
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-slide-up">
        <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/60 shadow-[0_12px_40px_rgba(15,23,42,0.15)]">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {task ? 'Edit Task' : 'Create Task'}
          </h2>

          {/* Title Input */}
          <Input
            label="Title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="mb-4"
          />

          {/* Description Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              placeholder="Enter task description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-white/80 text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 hover:border-slate-300/80"
              rows={3}
            />
          </div>

          {/* Priority Select */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-white/80 text-slate-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 hover:border-slate-300/80"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>

          {/* Due Date Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Due Date</label>
            <input
              type="date"
              value={formData.dueDate ? formData.dueDate.toISOString().split('T')[0] : ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  dueDate: e.target.value ? new Date(e.target.value) : null,
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-white/80 text-slate-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 hover:border-slate-300/80"
            />
          </div>

          {/* Tags Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">Tags</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Add tag and press Enter"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200/60 bg-white/80 text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400 hover:border-slate-300/80 text-sm"
              />
              <Button variant="secondary" size="sm" onClick={addTag}>
                Add
              </Button>
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <div
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                  >
                    #{tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="text-slate-500 hover:text-slate-700 font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="secondary" size="md" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            {task && onDelete && (
              <Button
                variant="ghost"
                size="md"
                onClick={() => {
                  if (confirm('Are you sure you want to delete this task?')) {
                    onDelete(task.id);
                    onClose();
                  }
                }}
                className="flex-1 text-red-600 hover:bg-red-50"
              >
                Delete
              </Button>
            )}
            <Button variant="primary" size="md" onClick={handleSave} className="flex-1">
              {task ? 'Update' : 'Create'}
            </Button>
          </div>
        </Card>
      </div>
    </>
  );
};
