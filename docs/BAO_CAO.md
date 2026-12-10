# Báo cáo thực hành CI/CD

- Họ tên: Phan Tuấn Anh
- Mã số sinh viên: 24520126
- [Repo GitHub](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh)
- [Website production](https://btth6-viec-hoc-tuan-anh.vercel.app/)

## Phần 1. Ứng dụng và kiểm thử

Ứng dụng Vite + React cho phép thêm, đánh dấu hoàn thành, xóa, lọc và đếm công việc. Tên sau khi bỏ khoảng trắng phải dài từ 1 đến 100 ký tự. Danh sách được lưu trong `localStorage` với khóa `todos` và giữ lại khi tải lại trang.

| Mức kiểm thử | Số test qua | Minh chứng |
| --- | ---: | --- |
| Unit | 9 | [Job unit-and-build](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/actions/runs/48456912412/job/148847220457) |
| Giao diện | 4 | [Job unit-and-build](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/actions/runs/48456912412/job/148847220457) |
| E2E Chromium | 2 | [Job e2e](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/actions/runs/48456912412/job/148847471897) |

Ảnh kết quả trên runner: [`npm test` (13 test)](images/test-unit.jpg) và [`npm run test:e2e` (2 test)](images/test-e2e.jpg).

`npm run lint` và `npm run build` cũng chạy thành công. Sau khi deploy, đã thử thêm việc, đánh dấu hoàn thành, tải lại trang và xóa việc trên production.

![Bản production sau khi đổi tiêu đề](images/production.png)

## Phần 2. GitHub Actions

Workflow `CI` chạy với pull request và khi có push vào `main`. Job `unit-and-build` cài dependency theo lockfile bằng `npm ci`, chạy test, kiểm tra kiểu và build. Job `e2e` cài Chromium và chỉ chạy sau khi `unit-and-build` qua.

- [Ảnh workflow xanh](images/ci-green.jpg) và [lượt chạy của PR đổi tiêu đề](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/actions/runs/48456912412).
- [PR thử lỗi #3](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/pull/3) cố tình đổi kết quả mong đợi từ “Còn 1 việc” thành “Còn 2 việc”. `unit-and-build` thất bại, `e2e` bị bỏ qua và PR đã đóng. [Log lỗi tại src/App.test.jsx](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/actions/runs/48456715349/job/148846542089) · [Ảnh log CI đỏ](images/ci-red.jpg).

## Phần 3. Bảo vệ nhánh

`main` yêu cầu pull request, không yêu cầu người duyệt, bắt buộc hai check `unit-and-build` và `e2e`, yêu cầu nhánh cập nhật với `main` và áp dụng cả với quản trị viên. Lần thử cập nhật trực tiếp `main` bị từ chối. Công cụ GitHub trả thông báo `Action failed`. [Cấu hình bảo vệ nhánh](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/settings/branch_protection_rules/87643766) · [Ảnh quy tắc](images/branch-protection.jpg) · [Ảnh nút merge bị khóa tại PR #3](images/merge-blocked.jpg).

Các pull request đã merge trước khi nộp báo cáo:

1. [#1 Chạy CI trên Ubuntu 24.04](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/pull/1).
2. [#2 Báo khi bộ lọc không có công việc](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/pull/2).
3. [#4 Đổi tiêu đề trang Việc học của Tuấn Anh](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/pull/4).

## Phần 4. Deploy Vercel

[Preview của PR #4](https://btth6-viec-hoc-tuan-anh-git-f-176364-tuananhphan-pikas-projects.vercel.app) hiển thị “Việc học của Tuấn Anh” trong khi [production](https://btth6-viec-hoc-tuan-anh.vercel.app/) vẫn hiển thị “Việc học của tôi”. Preview có thể yêu cầu đăng nhập Vercel.

GitHub ghi nhận merge lúc **09:32:25** ngày 10/12/2026 (giờ Việt Nam). Lần kiểm tra đầu tiên thấy production trả HTTP 200 với tiêu đề mới là **09:32:45,331**. Khoảng cách theo mốc ghi nhận là **20,3 giây**. [PR #4](https://github.com/TuanAnhPhan-pika/BTTH6-CNWEB-ToDoList-ViecHoccuaTuanAnh/pull/4) · [Deployment preview trên Vercel](https://vercel.com/tuananhphan-pikas-projects/btth6-viec-hoc-tuan-anh/EotAEMFMN2vUdNGjqXtCc9AzxhxW).
