import { useState } from 'react';
import { CheckCircle2, Circle, Clock, Plus, MoreHorizontal } from 'lucide-react';
import { NeoCard } from './ui/NeoCard';
import { NeoBadge } from './ui/NeoBadge';
import { getTasks, getEvents } from '@/lib/data';
import { cn } from '@/lib/utils';

type TaskStatus = 'todo' | 'in-progress' | 'done';

interface Task {
  _id: string;
  title: string;
  status: TaskStatus;
  eventId: string;
  priority: 'low' | 'medium' | 'high';
}

const columns: { id: TaskStatus; label: string; color: string; icon: React.ElementType }[] = [
  { id: 'todo', label: 'To Do', color: '#FF6B6B', icon: Circle },
  { id: 'in-progress', label: 'In Progress', color: '#FFD93D', icon: Clock },
  { id: 'done', label: 'Done', color: '#22C55E', icon: CheckCircle2 },
];

const priorityColors = {
  low: '#C4B5FD',
  medium: '#FFD93D',
  high: '#FF6B6B',
};

export const TaskBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(getTasks());
  const events = getEvents();

  const getEventName = (eventId: string) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(t => t.status === status);
  };

  return (
    <NeoCard className="overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black uppercase flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C4B5FD] border-4 border-black flex items-center justify-center">
            <MoreHorizontal className="w-5 h-5" />
          </div>
          Task Board
        </h2>
        <div className="flex gap-2">
          <NeoBadge variant="primary">{tasks.length} Tasks</NeoBadge>
          <button className="p-2 bg-[#FFD93D] border-4 border-black hover:shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.id);
          const Icon = column.icon;

          return (
            <div key={column.id} className="bg-[#FFFDF5] border-4 border-black">
              {/* Column Header */}
              <div
                className="p-3 border-b-4 border-black flex items-center justify-between"
                style={{ backgroundColor: column.color }}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5" />
                  <span className="font-black uppercase text-sm">{column.label}</span>
                </div>
                <span className="w-6 h-6 bg-white border-2 border-black flex items-center justify-center text-xs font-bold">
                  {columnTasks.length}
                </span>
              </div>

              {/* Tasks */}
              <div className="p-2 space-y-2 min-h-[150px]">
                {columnTasks.map((task, index) => (
                  <div
                    key={task._id}
                    className={cn(
                      'p-3 bg-white border-4 border-black cursor-pointer hover:shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all',
                      index % 2 === 0 ? 'rotate-0' : 'rotate-1'
                    )}
                  >
                    <p className="font-bold text-sm mb-2">{task.title}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-black/60 truncate max-w-[100px]">
                        {getEventName(task.eventId)}
                      </span>
                      <div className="flex gap-1">
                        <span
                          className="w-3 h-3 border-2 border-black"
                          style={{ backgroundColor: priorityColors[task.priority] }}
                          title={`Priority: ${task.priority}`}
                        />
                      </div>
                    </div>

                    {/* Move Buttons */}
                    <div className="flex gap-1 mt-2 pt-2 border-t-2 border-black/10">
                      {column.id !== 'todo' && (
                        <button
                          onClick={() => moveTask(task._id, 'todo')}
                          className="flex-1 py-1 text-xs font-bold bg-[#FF6B6B] border-2 border-black hover:shadow-[2px_2px_0px_#000] transition-all"
                        >
                          ←
                        </button>
                      )}
                      {column.id !== 'done' && (
                        <button
                          onClick={() => moveTask(task._id, column.id === 'todo' ? 'in-progress' : 'done')}
                          className="flex-1 py-1 text-xs font-bold bg-[#22C55E] border-2 border-black hover:shadow-[2px_2px_0px_#000] transition-all"
                        >
                          {column.id === 'todo' ? 'Start →' : 'Done →'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {columnTasks.length === 0 && (
                  <div className="p-4 text-center border-4 border-dashed border-black/20">
                    <p className="text-sm text-black/40 font-medium">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 pt-4 border-t-4 border-black">
        <span className="text-xs font-bold uppercase text-black/60">Priority:</span>
        {Object.entries(priorityColors).map(([priority, color]) => (
          <div key={priority} className="flex items-center gap-1">
            <span className="w-3 h-3 border-2 border-black" style={{ backgroundColor: color }} />
            <span className="text-xs font-bold uppercase">{priority}</span>
          </div>
        ))}
      </div>
    </NeoCard>
  );
};
