# Object destructuring
## Destruct
- lấy giá trị của các thuộc tính, trong object 
- giúp code ngắn gọn hơn



# Fixture
## Playwright sử dụng concept fixture
- page
- request

## Fixture trong Playwright là cơ chế:

-  Tái sử dụng setup/teardown code
- Chia sẻ objects giữa các test
- Tạo môi trường test độc lập
- Mở rộng build-in fixtures
- Nhóm test theo ngữ nghĩa, thay vì common setup

## Build-in fixtures
- page - Page : tạo 1 page riêng biệt cho test
- context - BrowserContext: Tạo 1 context riêng biệt cho test
- browser - Browser: dùng chung giữa các test để tối ưu tài nguyên
- browserName - string: tên browser đang chạy, có thể là chromium, firefox hay webkit
- request - APIRequestContext: một APIRequestContext instance độc lập

# Test generator
- Thao tác để sinh ra code

## Sử dụng test generator trong PW
- Record new: tạo file mới và bắt đầu record
- Record at cursor: record và sinh ra code tại vị trí con trỏ chuột
- Assertion: Generate ra so sánh

# Video recording

- Sửa trong file playwright.config.ts, mục use

## mode
- off: tắt, không record
- on: bật, record tất cả các test
- retain-on-failure: record hết , nhưng chỉ giữ lại test fail
- on-first-retry: record những test nào fail và retry


