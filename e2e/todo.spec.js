import { expect, test } from '@playwright/test';

async function addTask(page, title) {
  await page.getByLabel('Tên công việc').fill(title);
  await page.getByRole('button', { name: 'Thêm', exact: true }).click();
}

test('thêm, hoàn thành và lọc công việc', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Việc học của Tuấn Anh');
  await expect(page.getByRole('heading', { name: 'Việc học của Tuấn Anh' })).toBeVisible();
  await addTask(page, 'Nộp báo cáo');
  await addTask(page, 'Đọc tài liệu');
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check();
  await expect(page.getByText('Còn 1 việc')).toBeVisible();
  await page.getByRole('button', { name: 'Đã xong', exact: true }).click();
  await expect(page.getByRole('checkbox', { name: 'Nộp báo cáo' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Đọc tài liệu' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Chưa xong', exact: true }).click();
  await expect(page.getByRole('checkbox', { name: 'Đọc tài liệu' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Nộp báo cáo' })).toHaveCount(0);
});

test('giữ công việc và trạng thái sau khi tải lại', async ({ page }) => {
  await page.goto('/');
  await addTask(page, 'Ôn bài');
  await page.getByRole('checkbox', { name: 'Ôn bài' }).check();
  await page.reload();
  await expect(page.getByRole('checkbox', { name: 'Ôn bài' })).toBeChecked();
  await expect(page.getByText('Còn 0 việc')).toBeVisible();
});
