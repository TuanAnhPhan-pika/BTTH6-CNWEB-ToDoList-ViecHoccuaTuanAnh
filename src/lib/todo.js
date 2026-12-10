export function createTask(title) {
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < 1 || trimmedTitle.length > 100) {
    throw new Error('Tên công việc phải dài từ 1 đến 100 ký tự.');
  }

  return { id: crypto.randomUUID(), title: trimmedTitle, done: false };
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task);
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.done);
  if (filter === 'done') return tasks.filter((task) => task.done);
  return tasks;
}

export function countRemaining(tasks) {
  return filterTasks(tasks, 'active').length;
}

export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]');
}
