# Việc học của Tuấn Anh

Ứng dụng Todo bằng Vite và React cho bài thực hành CI/CD. Danh sách công việc được lưu trong trình duyệt với khóa `todos`.

[Bản production trên Vercel](https://btth6-viec-hoc-tuan-anh.vercel.app/)
https://btth6-viec-hoc-tuan-anh.vercel.app/

## Chạy trên máy

Dùng Node.js 24 LTS.

```sh
npm ci
npm run dev
```

## Kiểm tra

```sh
npm test
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

GitHub Actions chạy hai job `unit-and-build` và `e2e` trên pull request và khi `main` thay đổi. Vercel tạo bản preview cho nhánh của pull request và cập nhật production từ `main`.

[Báo cáo thực hành](docs/BAO_CAO.md)

## Firebase Analytics

Sao chép `.env.example` thành `.env.local` rồi điền cấu hình Firebase Web App đã bật Google Analytics. Trên Vercel, thêm cùng các biến môi trường vào Production và tạo một deployment mới. Khi các biến này chưa được cấu hình, app vẫn chạy Todo mà không gửi sự kiện.

Để kiểm tra sự kiện, thêm `?analytics_debug=1` vào URL rồi mở DebugView của Google Analytics. Các sự kiện Todo chỉ gửi độ dài tiêu đề, lý do kiểm tra dữ liệu, trạng thái đã xong và mã bộ lọc.
