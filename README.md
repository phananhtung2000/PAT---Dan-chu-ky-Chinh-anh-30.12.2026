# Đưa PAT WORKSPACE 2027 lên GitHub Pages và cài thành ứng dụng

## 1. Đưa file lên GitHub
1. Tạo repo mới (public) tên `pat-workspace-2027`, không đặt trong thư mục `apps/` của portal.
2. Upload `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` vào **thư mục gốc** repo.
3. Settings → Pages → Branch `main`, thư mục `/ (root)` → Save.
4. Đợi vài phút, mở `https://<username>.github.io/pat-workspace-2027/`.

Đường dẫn đều là tương đối nên không cần sửa gì thêm.

## 2. Android (Chrome)
Mở link → menu 3 chấm → "Cài đặt ứng dụng" / "Thêm vào Màn hình chính".

## 3. Windows 11 (Edge/Chrome)
Mở link → biểu tượng "Cài đặt" trên thanh địa chỉ (hoặc menu → Ứng dụng → Cài đặt trang này như một ứng dụng).

## 4. Kiểm tra
F12 → tab Application → Manifest và Service Workers (hoặc Lighthouse → Progressive Web App nếu bản Chrome còn mục này).

## 5. Cập nhật phiên bản
Thay `index.html` (nhớ giữ 4 đoạn khai báo PWA trong `<head>`), đổi `v1` → `v2` trong `sw.js`.
Không đổi `id`, `name`, `start_url`, `scope`, tên file icon.

## 6. Khi Chrome Android báo "Ứng dụng này đã được cài đặt rồi" nhưng không mở được
1. **Sao lưu/xuất dữ liệu trong app trước**; không bấm nút Reset.
2. Cài đặt → Ứng dụng, gỡ mục tên phần mềm (và portal nếu có).
3. Đóng hẳn Chrome rồi mở lại link.
4. Nếu vẫn không hiện "Cài đặt ứng dụng": kiểm tra scope/`id`; scope của các app không được lồng nhau.
5. Chỉ khi vẫn kẹt: xoá dữ liệu Chrome hoặc gỡ cài lại. Cách này xoá luôn dữ liệu của mọi app trên domain, bắt buộc sao lưu trước.
