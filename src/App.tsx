import { useEffect, useState, type FormEvent } from 'react';
import { trackTodoEvent } from './lib/analytics';
import { countRemaining, createTask, filterTasks, loadTasks, removeTask, toggleTask } from './lib/todo.js';

const filters = [
  { value: 'all', label: 'Tất cả' },
  { value: 'active', label: 'Chưa xong' },
  { value: 'done', label: 'Đã xong' },
] as const;

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]['value']>('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }, [tasks]);

  function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const task = createTask(title);
      setTasks((current) => [...current, task]);
      setTitle('');
      setError('');
      trackTodoEvent({ name: 'add_task', title_length: task.title.length });
    } catch (err) {
      setError((err as Error).message);
      const length = title.trim().length;
      if (length === 0 || length > 100) {
        trackTodoEvent({ name: 'task_invalid', reason: length === 0 ? 'empty' : 'too_long' });
      }
    }
  }

  const visibleTasks = filterTasks(tasks, filter);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <section aria-labelledby="app-title" className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
        <header className="mb-5 border-b border-slate-200 pb-4">
          <h1 id="app-title" className="text-xl font-bold tracking-tight">Việc học của Tuấn Anh</h1>
        </header>

        <form onSubmit={handleAdd}>
          <label className="mb-2 block text-sm font-medium" htmlFor="task-title">Tên công việc</label>
          <div className="flex gap-2">
            <input
              id="task-title"
              name="title"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'title-error' : undefined}
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setError('');
              }}
            />
            <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white" type="submit">Thêm</button>
          </div>
          {error && <p id="title-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 py-4">
          <div role="group" aria-label="Bộ lọc trạng thái công việc" className="flex gap-1 rounded-lg bg-slate-100 p-1">
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => {
                  if (value === filter) return;
                  setFilter(value);
                  trackTodoEvent({ name: 'change_filter', filter: value });
                }}
                className={`rounded-md px-3 py-1.5 text-sm ${filter === value ? 'bg-white font-medium shadow-xs' : 'text-slate-600'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-600">Còn {countRemaining(tasks)} việc</p>
        </div>

        {visibleTasks.length === 0 && (
          <p className="py-5 text-sm text-slate-600">Chưa có công việc trong danh sách này.</p>
        )}
        <ul className="divide-y divide-slate-200">
          {visibleTasks.map((task) => (
            <li key={task.id} className="flex items-start justify-between gap-4 py-3">
              <label className="flex min-w-0 items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(event) => {
                    setTasks((current) => toggleTask(current, task.id));
                    if (event.target.checked) trackTodoEvent({ name: 'complete_task' });
                  }}
                  className="mt-0.5 size-4 shrink-0 accent-slate-900"
                />
                <span className={`break-all ${task.done ? 'text-slate-500 line-through' : ''}`}>{task.title}</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setTasks((current) => removeTask(current, task.id));
                  trackTodoEvent({ name: 'delete_task', was_done: task.done });
                }}
                className="rounded px-2 text-sm font-medium text-red-700 hover:bg-red-50"
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
