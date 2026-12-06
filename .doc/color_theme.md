# Bảng Màu Chủ Đề & Hệ Thống Token (Color Theme) - Garden Empire

Tài liệu này ghi chú và đồng bộ toàn bộ bảng màu chính của chủ đề **Deep Forest Botanical Glassmorphism & Renaissance Aesthetics** được sử dụng xuyên suốt trong dự án **Garden Empire**.

> **Nguồn sự thật trong mã nguồn (Single Source of Truth):**
> - Toàn hệ thống (`index.html`, `lobby.html`, `waiting-room.html`, `game.html`, `rules.css`, `settings.css`): [`client/css/common.css`](../client/css/common.css)
> - Cổng chào đón (`welcome.html`): [`client/css/welcome.css`](../client/css/welcome.css)

---

## 1. Triết Lý Chủ Đề Màu Sắc

- **Không gian nền (Deep Forest):** Sắc xanh rừng sâu rất tối (`#07100b` / `#05130b`) tạo chiều sâu tĩnh lặng, giảm mỏi mắt khi chơi lâu và làm nổi bật hiệu ứng kính mờ (`backdrop-filter: blur(14px)`).
- **Màu nhấn chính (Emerald & Jade Glow):** Xanh ngọc bích (`#10b981` / `#34d399`) đại diện cho sinh khí thực vật, trạng thái tương tác chính, nút CTA xanh lá và lượt đi hiện tại.
- **Màu nhấn hoàng gia (Renaissance Gold):** Vàng hổ phách (`#f59e0b` / `#fbbf24`) dùng cho Điểm Uy Tín (★), danh hiệu Quán Quân, vương miện Chủ phòng (Host) và Phân Bón Vàng WILD.

---

## 2. Nền & Bề Mặt Kính Mờ (Backgrounds & Glass Surfaces)

| Vai Trò | Token Hệ Thống (`common.css`) | Token Welcome (`welcome.css`) | Giá Trị Chuẩn | Mục Đích Sử Dụng |
|---|---|---|---|---|
| **Nền chính sâu** | `--bg-deep-forest` | `--welcome-bg-deep` | `#07100b` / `#05130b` | Màu nền gốc của toàn trang |
| **Gradient nền** | `--bg-forest-gradient` | `--welcome-bg-gradient` | `radial-gradient(circle at 50% 0%, #10291d 0%, #07100b 75%)` | Tạo luồng sáng tán rừng từ tâm trên |
| **Kính mờ chuẩn** | `--bg-surface-glass` | `--welcome-glass-surface` | `rgba(15, 35, 23, 0.75)` / `rgba(13, 38, 26, 0.72)` | Panel sảnh chờ, thẻ thông tin, modal |
| **Kính mờ đậm** | `--bg-surface-glass-heavy` | `--welcome-glass-elevated` | `rgba(11, 26, 17, 0.88)` / `rgba(18, 52, 35, 0.85)` | Cẩm nang luật chơi, bảng cài đặt, hộp nổi |
| **Bề mặt nâng** | `--bg-surface-elevated` | - | `#163321` | Nền toast thông báo, phần tử nổi tầng trên |
| **Bề mặt thẻ** | `--bg-surface-card` | - | `#12281b` | Thẻ phòng, thẻ bài phụ, khung nội dung |
| **Lớp phủ tối** | `--bg-overlay` | - | `rgba(3, 8, 5, 0.85)` | Backdrop phía sau modal |

---

## 3. Viền Kính & Độ Mờ (Borders & Glass Effects)

| Token | Giá Trị (`common.css` / `welcome.css`) | Mục Đích Sử Dụng |
|---|---|---|
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Viền mảnh mặc định cho panel, card, thanh phân cách |
| `--border-nature` | `rgba(74, 222, 128, 0.2)` | Viền xanh sinh thái khi hover panel hoặc khung chính |
| `--border-nature-focus` | `rgba(74, 222, 128, 0.6)` | Viền phát sáng khi focus input hoặc chọn đối tượng |
| `--welcome-glass-border` | `rgba(52, 211, 153, 0.22)` | Viền kính ngọc bích trên trang Welcome |
| `--welcome-glass-border-hover` | `rgba(52, 211, 153, 0.45)` | Viền kính phát quang khi hover trên trang Welcome |
| `--border-gold` | `rgba(245, 158, 11, 0.4)` | Viền vàng cho thẻ/mục liên quan đến Điểm Uy Tín hoặc Chủ phòng |
| `--border-gold-focus` | `rgba(251, 191, 36, 0.8)` | Viền vàng rực khi highlight trạng thái cao cấp |
| `--backdrop-blur` | `blur(14px)` | Độ mờ kính đồng nhất cho `.glass-panel` và modal |

---

## 4. Màu Chữ & Phân Cấp Thị Giác (Typography Colors)

| Token | Giá Trị (`common.css`) | Token Welcome (`welcome.css`) | Mục Đích Sử Dụng |
|---|---|---|---|
| `--text-pure` | `#ffffff` | `--welcome-text-hero` (`#ffffff`) | Tiêu đề lớn `h1-h6`, điểm số chính, chữ nổi bật nhất |
| `--text-primary` | `#f1f5f9` | `--welcome-text-primary` (`#f0fdf4`) | Văn bản nội dung chính, nhãn form |
| `--text-secondary` | `#94a3b8` | `--welcome-text-secondary` (`#cbd5e1`) | Mô tả phụ, phụ đề, text tab chưa chọn |
| `--text-muted` | `#64748b` | `--welcome-text-muted` (`#94a3b8`) | Chú thích nhỏ, placeholder, thông số phụ |
| `--text-gold` | `#fbbf24` | `--welcome-gold-bright` (`#fbbf24`) | Điểm Uy Tín ★, danh hiệu chiến thắng, nhấn mạnh hoàng gia |
| `--text-emerald` | `#4ade80` | - | Trạng thái thành công, điểm nhấn thiên nhiên |

---

## 5. Hệ Thống 6 Dòng Tinh Hoa Năng Lượng (Resource Tokens)

Mỗi loại tài nguyên có 3 lớp màu đồng bộ gồm **màu chính**, **màu sáng (light)**, **gradient 135deg** và **hào quang (`--glow-*`)**:

| Tài Nguyên | Biểu Tượng | Màu Chính | Màu Sáng (`-light`) | Gradient (`--grad-*`) | Hào Quang (`--glow-*`) |
|---|---|---|---|---|---|
| **Đất (Dirt / Earth)** | 🟫 | `--color-dirt`: `#8b5a2b` | `#b4743c` | `#a4642f -> #5c3516` | `0 0 14px rgba(164, 100, 47, 0.45)` |
| **Hạt Giống (Seed)** | 🌰 | `--color-seed`: `#64748b` | `#94a3b8` | `#64748b -> #475569` | `0 0 14px rgba(100, 116, 139, 0.45)` |
| **Ánh Sáng (Sunlight)** | ☀️ | `--color-sunlight`: `#f59e0b` | `#fbbf24` | `#f59e0b -> #b45309` | `0 0 14px rgba(245, 158, 11, 0.5)` |
| **Nước (Water)** | 💧 | `--color-water`: `#0ea5e9` | `#38bdf8` | `#38bdf8 -> #0369a1` | `0 0 14px rgba(14, 165, 233, 0.5)` |
| **Dinh Dưỡng (Nutrients)** | 🧪 | `--color-nutrients`: `#10b981` | `#34d399` | `#34d399 -> #047857` | `0 0 14px rgba(16, 185, 129, 0.5)` |
| **Phân Bón Vàng (Wild)** | ⭐ | `--color-wild`: `#fbbf24` | `#fef08a` | `#fef08a -> #f59e0b -> #b45309` | `0 0 18px rgba(251, 191, 36, 0.7)` |

> Lưu ý: `--color-earth`, `--color-earth-light`, `--grad-earth`, `--glow-earth` trong `common.css` là alias trỏ trực tiếp sang nhóm `--color-dirt*` để tương thích đồng bộ giữa backend và frontend.

---

## 6. Cấp Bậc Thẻ Cây (Tier Card Accents)

| Cấp Bậc | Ý Nghĩa Sinh Thái | Màu Nhấn (`--tier-*-color`) | Viền (`--tier-*-border`) | Nền Gradient (`--tier-*-bg`) |
|---|---|---|---|---|
| **Tier 1** | Mầm non & dây leo | `#34d399` (Ngọc bích) | `rgba(52, 211, 153, 0.35)` | `rgba(16, 185, 129, 0.12) -> rgba(11, 26, 17, 0.9)` |
| **Tier 2** | Cây bụi & hoa quả | `#38bdf8` (Thiên thanh) | `rgba(56, 189, 248, 0.4)` | `rgba(14, 165, 233, 0.14) -> rgba(11, 26, 17, 0.9)` |
| **Tier 3** | Cổ thụ đại ngàn | `#fbbf24` (Hoàng kim) | `rgba(251, 191, 36, 0.5)` | `rgba(245, 158, 11, 0.16) -> rgba(11, 26, 17, 0.9)` |

---

## 7. Màu Trạng Thái & Tương Tác Hệ Thống

| Trạng Thái | Bảng Màu Chính | Nơi Áp Dụng |
|---|---|---|
| **Hoạt động / Lượt đi (Active)** | `#10b981` / `#34d399`, chữ `#6ee7b7` | Tab active, toggle bật, khung người chơi đang tới lượt, nút Bắt Đầu |
| **Cảnh báo / Rời phòng / AFK** | `#f59e0b` / `#d97706` | Toast cảnh báo, huy hiệu AFK, cảnh báo vượt 10 token |
| **Lỗi / Đóng / Nguy hiểm** | `#ef4444` / `#fca5a5`, nền `rgba(239, 68, 68, 0.2)` | Nút đóng modal khi hover, toast lỗi, đồng hồ đếm ngược khẩn cấp |
| **Đã rời ván (Abandoned)** | `rgba(100, 116, 139, 0.55)` | Làm mờ ghế đối thủ thoát trận (`player-abandoned`) |

---

## 8. Quy Tắc Đồng Bộ Khi Mở Rộng Giao Diện

1. **Luôn ưu tiên biến CSS trong [`client/css/common.css`](../client/css/common.css):** Không hardcode mã màu trùng lặp nếu đã có token ngữ nghĩa tương ứng.
2. **Đồng bộ 2 chiều với trang Welcome:** Nếu cập nhật bảng màu nền hoặc màu nhấn hoàng gia/ngọc bích trong `common.css`, kiểm tra và đối chiếu tương ứng với nhóm `--welcome-*` trong [`client/css/welcome.css`](../client/css/welcome.css).
3. **Đảm bảo độ tương phản (Contrast):** Trên nền tối `#07100b` / `#12281b`, văn bản chính luôn dùng `#ffffff` hoặc `#f1f5f9`, văn bản phụ tối thiểu `#94a3b8` để giữ khả năng đọc rõ ràng trên mọi màn hình.
4. **Hiệu ứng & Dữ liệu số:** Giữ hiệu ứng glow trong ngưỡng dịu mắt, hỗ trợ `@media (prefers-reduced-motion: reduce)` và dùng `font-variant-numeric: tabular-nums` cho mọi chỉ số điểm/token/thời gian.
