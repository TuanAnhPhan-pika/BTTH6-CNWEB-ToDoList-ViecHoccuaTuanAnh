import { describe, expect, it } from 'vitest';
import { countRemaining, createTask, filterTasks, removeTask, toggleTask } from './todo.js';

const tasks = [
  { id: 'a', title: 'Viết báo cáo', done: false },
  { id: 'b', title: 'Đọc tài liệu', done: true },
];

describe('createTask', () => {
  it.each(['', '   ', 'a'.repeat(101)])('từ chối tên không hợp lệ (%j)', (title) => {
    expect(() => createTask(title)).toThrow();
  });

  it.each(['a', 'a'.repeat(100)])('chấp nhận tên ở biên (%j)', (title) => {
    expect(createTask(`  ${title}  `)).toMatchObject({ title, done: false });
  });
});

it('đổi trạng thái theo ID và giữ nguyên dữ liệu đầu vào', () => {
  expect(toggleTask(tasks, 'a')).toEqual([{ ...tasks[0], done: true }, tasks[1]]);
  expect(tasks[0].done).toBe(false);
});

it('xóa đúng công việc', () => {
  expect(removeTask(tasks, 'a')).toEqual([tasks[1]]);
});

it('lọc theo trạng thái', () => {
  expect(filterTasks(tasks, 'all')).toEqual(tasks);
  expect(filterTasks(tasks, 'active')).toEqual([tasks[0]]);
  expect(filterTasks(tasks, 'done')).toEqual([tasks[1]]);
});

it('đếm các công việc chưa xong', () => {
  expect(countRemaining(tasks)).toBe(1);
});
