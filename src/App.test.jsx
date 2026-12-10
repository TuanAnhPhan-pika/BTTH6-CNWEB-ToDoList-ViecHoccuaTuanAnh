import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it } from 'vitest';
import App from './App';

beforeEach(() => localStorage.clear());

async function addTask(user, title) {
  await user.type(screen.getByLabelText('Tên công việc'), title);
  await user.click(screen.getByRole('button', { name: 'Thêm' }));
}

it('thêm công việc và cập nhật bộ đếm', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Mua sữa');
  expect(screen.getByRole('checkbox', { name: 'Mua sữa' })).toBeInTheDocument();
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument();
});

it('báo lỗi khi tên chỉ có khoảng trắng', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, '   ');
  expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100 ký tự');
  expect(screen.queryByRole('checkbox')).toBeNull();
});

it('xóa công việc và cập nhật bộ đếm', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Đọc sách');
  await user.click(screen.getByRole('button', { name: 'Xóa' }));
  expect(screen.queryByRole('checkbox', { name: 'Đọc sách' })).toBeNull();
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument();
});

it('hiện thông báo khi bộ lọc không có kết quả', async () => {
  const user = userEvent.setup();
  render(<App />);
  await addTask(user, 'Đọc sách');
  await user.click(screen.getByRole('button', { name: 'Đã xong' }));
  expect(screen.getByText('Chưa có công việc trong danh sách này.')).toBeInTheDocument();
  expect(screen.queryByRole('checkbox')).toBeNull();
});
