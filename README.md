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
