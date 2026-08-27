# BIO10 Learning Journal

Cổng học liệu công khai cho Dự án 1 Sinh học 10. Website là các tệp HTML, CSS, JavaScript và JSON tĩnh, không nhận bài, không lưu điểm và không chứa dữ liệu học sinh.

## Chạy cục bộ

Từ thư mục gốc của repository, chạy một máy chủ HTTP tĩnh, sau đó mở địa chỉ được cung cấp trong trình duyệt. Ví dụ:

```bash
python3 -m http.server 4173
```

Mở `http://localhost:4173/`.

## Nội dung

Trang chủ hiển thị tám câu hỏi nghiên cứu và tám tài nguyên hướng dẫn. Dữ liệu chủ đề nằm trong `data/project-topics-da1.json`; dữ liệu tài nguyên nằm trong `data/resources.json`; các trang tài nguyên nằm trong `tai-nguyen/`.

## Triển khai

Repository được cấu hình GitHub Actions để kiểm tra các tệp JSON, xác nhận tám chủ đề, xác nhận tám tài nguyên và xuất bản trực tiếp lên GitHub Pages khi có thay đổi trên nhánh `main`.

## Riêng tư

Không đưa tên học sinh, thông tin liên hệ, dữ liệu sức khỏe, ảnh nhận diện, mật khẩu, token hoặc khóa API vào repository công khai. Việc nộp bài và phản hồi được thực hiện trong Google Classroom của lớp.
