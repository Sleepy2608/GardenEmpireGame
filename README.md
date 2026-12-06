# 🌿 GARDEN EMPIRE — CHIẾN THUẬT KHU VƯỜN ĐẾ CHẾ

> **Một trò chơi bàn cờ chiến thuật thời gian thực lấy cảm hứng từ kiệt tác Splendor, kết hợp chủ đề xây dựng vườn sinh thái, tối ưu hóa tài nguyên và tranh đoạt điểm danh tiếng vĩnh viễn.**

<div align="center">

[![Version](https://img.shields.io/badge/Version-v1.7.0-10B981?style=for-the-badge&logo=semver&logoColor=white)](https://garden-empire-game.vercel.app)

[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://garden-empire-game.vercel.app) [![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)](https://gardenempiregame.onrender.com) [![Clever Cloud](https://img.shields.io/badge/Clever%20Cloud-2C3E50?style=for-the-badge&logo=clevercloud&logoColor=white)](https://console.clever-cloud.com) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://console.clever-cloud.com) [![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/) [![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot) [![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

</div>

---

## 📌 MỤC LỤC

1. [Giới Thiệu Trò Chơi](#-1-giới-thiệu-trò-chơi)
2. [Cốt Truyện & Luật Chơi Cốt Lõi](#-2-cốt-truyện--luật-chơi-cốt-lõi)
3. [Kiến Trúc Kỹ Thuật (Tech Stack)](#-3-kiến-trúc-kỹ-thuật-tech-stack)
4. [Cấu Trúc Thư Mục Dự Án](#-4-cấu-trúc-thư-mục-dự-án)
5. [Hướng Dẫn Cài Đặt & Chạy Môi Trường Local](#-5-hướng-dẫn-cài-đặt--chạy-môi-trường-local)
   - [Chạy với Docker Compose (Khuyên dùng)](#cách-1-chạy-1-click-bằng-docker-compose-khuyên-dùng)
   - [Chạy thủ công không dùng Docker](#cách-2-chạy-thủ-công-không-dùng-docker)
6. [Triển Khai Production & Cloud Hosting](#-6-triển-khai-production--cloud-hosting)
7. [Kiểm Thử Tự Động (Testing & E2E)](#-7-kiểm-thử-tự-động-testing--e2e)

---

## 🌿 1. Giới Thiệu Trò Chơi

**Garden Empire** đưa người chơi vào vai các nghệ nhân thực vật học tài hoa, cạnh tranh kiến tạo khu vườn thượng uyển tráng lệ nhất vương quốc:
- **Cổng chào đón & Bảng điều khiển khởi động tân binh (Welcome Dashboard & Grand Portal):** Giao diện chào đón tân binh lộng lẫy theo phong cách Deep Forest Glassmorphism & Renaissance Botanical Aesthetics (`design-taste-frontend`, `gpt-taste`); cấu trúc AIDA chuẩn mực, Gapless Bento Grid 6 tinh hoa năng lượng, showcase 3 cấp độ thực vật và 10 Vị Khách Hoàng Gia, canvas bào tử đom đóm sinh thái và cơ chế prefetch 0ms.
- **Kịch bản & Cốt truyện sử thi Thánh địa Flora Valley (Botanical Lore & World-Building):** Bối cảnh Fantasy – Strategy – Nature – Renaissance hào hùng; hành trình từ Apprentice Gardener đến Grand Master of Flora Valley, gắn liền với các mốc điểm Uy Tín ★ trong board game.
- **Hệ thống chuyển động & chuyển cảnh mượt mà toàn diện (`charles-*` Motion System):** Tích hợp trọn bộ View Transitions API, staggered entrance cascade, avatar spring pop, input glow lift, card hover physics, và nhịp thở hoàng gia cho toàn bộ các trang giao diện (ngoại trừ bàn cờ in-game); hỗ trợ toàn diện `@media (prefers-reduced-motion: reduce)`.
- **Thu thập năng lượng thiên nhiên** (Đất, Nước, Ánh Sáng, Hạt Giống, Dinh Dưỡng, Phân Bón Vàng).
- **Bộ sưu tập 90 thẻ bài sinh thái học thực tế (Real Botanical Photos — 100% Coverage):** Toàn bộ 90 thẻ cây trong hệ thống (40 Tier 1: mầm non & dây leo, 30 Tier 2: cây bụi & hoa quả, 20 Tier 3: cổ thụ đại ngàn) đều sở hữu ảnh chụp thực tế sinh động, tối ưu hóa định dạng kép WebP & PNG, chuẩn hóa danh pháp phân loại học Linnaeus và hiệu ứng thị giác Deep Forest Glassmorphism độc bản.
- **Bàn cờ Tabletop 3D (Around-the-Table Arena):** Chiếu cờ 3D sinh động ở trung tâm, các đối thủ ngồi bao quanh bàn và thanh điều khiển của bạn cố định ở đáy, tự động co giãn (`TabletopFit`) vừa vặn mọi màn hình.
- **Hộp thông tin người chơi & Bóc tách tài nguyên cầm tay (Players' Box & Opponent Tokens Visibility):** Tái thiết kế toàn diện khung đối thủ chuẩn Wireframe 5 phân khu phân tách bởi đường viền ánh kim hoàng gia; bóc tách chi tiết từng viên trong **6 loại token đối thủ đang cầm trên tay** (Đất, Nước, Ánh Sáng, Hạt Giống, Dinh Dưỡng, Phân Bón Vàng), tích hợp dải giảm giá vĩnh viễn, cảnh báo chạm trần bài giữ (3/3) và chống tràn/gãy dòng tuyệt đối.
- **Nhật ký hành động thời gian thực (Game Action Logs):** Ghi lại chi tiết từng lượt bốc token, giữ thẻ, trồng cây, đón khách quý, chạm mốc 15 điểm chung kết; tích hợp widget cuộn mượt và nút mũi tên `▼`/`▲` thu gọn thành 1 dòng mini ticker mỏng nhẹ.
- **Khung trò chuyện trực tuyến (In-Game Chat Box):** Tương tác thời gian thực tại góc dưới bên trái bàn đấu, đối xứng với Game Logs; nút thu gọn/mở rộng chuyên dụng `#btn-toggle-chat-collapse` đồng bộ cùng thanh Top Bar, hỗ trợ phím tắt `Enter` mở nhanh/gửi tin, huy hiệu tin chưa đọc (Unread badge), âm thanh pop nhẹ nhàng, lưu trữ in-memory RAM (khôi phục sau F5) và cơ chế chống spam/khử độc XSS an toàn.
- **Pop-up vinh danh kết thúc ván đấu & Đếm ngược đóng phòng (Endgame Announcement & Auto-Exit):** Tự động phát sóng pop-up ăn mừng chiến thắng đồng bộ tới tất cả người chơi khi ván đấu khép lại; cá nhân hóa thông điệp vinh danh, hiển thị bảng xếp hạng Podium 4 vị trí (kèm luật Tiebreaker ít thẻ hơn thắng), đồng hồ đếm ngược 20s tự động đóng phòng/về sảnh và thanh nổi *Endgame Floating Bar* khi thu nhỏ để xem lại bàn cờ.
- **Xử lý người chơi rời phòng & Chiến thắng mặc định (Player Leave & Walkover Victory):** Tự động phát Toast thông báo sinh thái hổ phách kèm âm thanh khi có người rời phòng chờ hoặc bàn đấu; tự động chuyển giao quyền Chủ phòng (Host) kèm thông báo phong chức; cơ chế chống đóng băng lượt chơi (Anti-Freeze Turn) tự động chuyển quyền đi tiếp cho nghệ nhân kế tiếp; làm mờ ghế đối thủ trên bàn cờ 3D Tabletop (`player-abandoned`, badge `🍂 Đã Rời Ván`); và kích hoạt luật chiến thắng mặc định (Walkover) vinh danh người duy nhất kiên trì ở lại khi toàn bộ đối thủ bỏ cuộc.
- **Tối ưu khởi động In-Memory & Keep-Alive Server (Fast Boot & Zero-Latency Lobby):** Loại bỏ tiến trình khởi tạo JPA/Database dư thừa giúp tăng tốc độ khởi động máy chủ gấp 3 lần (~6s), tích hợp endpoint siêu nhẹ `/api/rooms/ping` giữ ấm máy chủ 24/7 và cơ chế Prefetch danh sách phòng 0ms ngay từ trang chủ.
- **Phòng chờ & Quản lý chủ phòng (Waiting Room):** Quản lý chủ phòng (Room Host), chỉ chủ phòng có quyền bắt đầu trận đấu khi đủ 2–4 người chơi, tính năng kick người chơi kèm lệnh cấm 2 phút (cooldown ban) và chọn ngẫu nhiên lượt đi đầu tiên.
- **Đồng bộ đa người chơi thời gian thực (Real-time Multiplayer)** với độ trễ thấp thông qua WebSocket Native.
- **Hệ thống nhạc nền thời kỳ Phục Hưng & Âm thanh không gian (Botanical Ambient & Renaissance Soundtrack System):** Tích hợp trọn bộ 5 kiệt tác nhạc nền thời kỳ Phục Hưng sáng tác bởi nhà soạn nhạc cổ điển lừng danh **Kevin MacLeod** (Incompetech), cấp phép theo chuẩn quốc tế **Creative Commons: By Attribution 4.0 International (CC-BY 4.0)** (*Willow and the Light*, *Angevin B*, *Suonatore di Liuto*, *Master of the Feast*, *The Curtain Rises*) phản chiếu trọn vẹn chiều sâu không gian Thánh địa Flora Valley cùng bảng ghi nhận tác quyền trực quan trong game (Welcome Footer & Rules Codex); module điều khiển `BGMController` tối tân với cơ chế chuyển cảnh âm lượng mượt mà (Linear Sequential Fade), tự động hạ âm lượng nền (Volume Ducking) khi phát hiệu ứng hoặc khi đồng hồ lượt đi vào giai đoạn khẩn cấp ($\le 10\text{s}$), tự động tạm dừng nhường chỗ cho kèn chiến thắng (*The Curtain Rises*) trên bục vinh danh Podium, nút bật/tắt âm thanh toàn cục đồng bộ LocalStorage, và cơ chế giải quyết triệt để rào cản Autoplay Policy trên mọi trình duyệt di động/desktop.
- **Hệ thống cài đặt toàn cục & Tùy chọn trải nghiệm (Global Settings & Modular Preferences):** Modal cài đặt kính mờ Deep Forest Glassmorphism 4 phân khu ngữ nghĩa (*Âm thanh*, *Đồ họa*, *Bàn đấu*, *Hệ thống*), tích hợp nút bánh răng ⚙️ đồng bộ trên cả 5 màn hình; 3 thanh trượt điều chỉnh âm lượng Master/BGM/SFX độc lập kèm nút thử âm; các tùy chọn tối ưu đồ họa (bật/tắt bào tử đom đóm sinh thái, giảm chuyển động reduced-motion, tắt zoom 3D thẻ bài); chuông hòa âm E5-A5-C6 báo lượt chơi; chuông pop tin nhắn chat; hỗ trợ phím tắt toàn cục `O`, `,`, `Esc`, `M` và khôi phục cài đặt gốc 1 chạm.

---

## 🎲 2. Cốt Truyện & Luật Chơi Cốt Lõi

> 📜 **Biên Niên Sử Flora Valley (Lore):** Lấy bối cảnh thời kỳ *Phục Hưng Thực Vật Học (The Botanical Renaissance)* tại thung lũng màu mỡ **Flora Valley**, người chơi hóa thân thành một **Master Gardener (Bậc Thầy Làm Vườn)** xuất phát từ mảnh đất nhỏ đơn sơ và lượng tài nguyên hạn chế, từng bước ươm mầm các loài thảo mộc, xây dựng cỗ máy sinh thái và thu hút sự công nhận từ 10 Giám Tuyển Hoàng Gia để đoạt danh hiệu Tân Vương Đế Chế Vườn Sinh Thái.  
> 📖 *Đọc toàn bộ kịch bản cốt truyện & truyền thuyết thế giới tại:* [.doc/storyline.md](.doc/storyline.md)

### 🔹 Hệ Thống Tài Nguyên (6 Loại Năng Lượng)
| Tài Nguyên | Biểu Tượng | Mô Tả |
|---|:---:|---|
| **Đất (Dirt)** | 🟫 | Đất phù sa màu mỡ nuôi dưỡng rễ cây |
| **Nước (Water)** | 💧 | Nguồn tưới tiêu trong lành duy trì sinh khí |
| **Ánh Sáng (Sunlight)** | ☀️ | Năng lượng quang hợp giúp cây vươn cao |
| **Hạt Giống (Seed)** | 🌰 | Mầm sống thuần khiết bắt đầu sự sống |
| **Chất Dinh Dưỡng (Nutrient)** | 🧪 | Khoáng chất vi lượng tối ưu hóa sinh trưởng |
| **Phân Bón Vàng (Wild)** | ⭐ | Năng lượng đa năng (vàng) thay thế cho bất kỳ tài nguyên nào |

### 🔹 3 Hành Động Trong Lượt (Mỗi lượt chỉ chọn 1):
1. **Lấy Token Năng Lượng:**
   - Lấy **3 viên token khác màu nhau**, HOẶC
   - Lấy **2 viên token cùng màu** (chỉ khả dụng khi chồng token đó trong ngân hàng còn $\ge 4$ viên).
   - *Giới hạn cầm tay:* Tối đa **10 token**.
2. **Mua & Trồng Cây (Plant Card):**
   - Trả chi phí token tương ứng trên thẻ bài (đã trừ đi mức giảm giá thường trực từ các cây đã trồng trước đó).
   - Nhận điểm danh tiếng (★) và mức giảm giá vĩnh viễn cho các lần mua tiếp theo.
3. **Đặt Chỗ Thẻ Cây (Reserve Card):**
   - Đặt chỗ bí mật 1 thẻ cây trên bàn hoặc thẻ úp từ bộ bài vào tay (tối đa giữ **3 thẻ**).
   - Nhận ngay **1 viên Phân Bón Vàng (WILD ⭐)** (nếu ngân hàng còn).

### 🔹 Vòng Chung Kết & Chiến Thắng (15 Điểm):
- Khi có bất kỳ nghệ nhân nào chạm mốc **$\ge 15$ điểm uy tín (★)**, hệ thống kích hoạt **Vòng Chung Kết (Final Round)**.
- Vòng đấu sẽ tiếp tục cho đến khi người chơi cuối cùng trong chu kỳ hoàn thành lượt đi (đảm bảo tất cả người chơi đều có số lượt đánh ngang nhau).
- Người có điểm uy tín cao nhất sẽ giành chiến thắng. Trường hợp hòa điểm, người trồng ít cây hơn (tối ưu chi phí hơn) sẽ giành cúp vô địch 🏆.

### 🔹 Thiết Lập Bàn Cờ Theo Số Người Chơi:
| Số Người Chơi | Token Thường Mỗi Loại | Token Vàng (WILD ⭐) | Khách Thăm Vườn Lộ Diện | Thẻ Cây Mở Ngửa |
|:---:|:---:|:---:|:---:|:---:|
| **2 Người** | 4 viên (tổng 20) | 5 viên | 3 khách | 4 thẻ / Tier (tổng 12) |
| **3 Người** | 5 viên (tổng 25) | 5 viên | 4 khách | 4 thẻ / Tier (tổng 12) |
| **4 Người** | 7 viên (tổng 35) | 5 viên | 5 khách | 4 thẻ / Tier (tổng 12) |

> 📖 **Xem cẩm nang luật chơi và hướng dẫn chiến thuật chi tiết tại:** [.doc/how_to_play.md](.doc/how_to_play.md)

---

## ⚙️ 3. Kiến Trúc Kỹ Thuật (Tech Stack)

```mermaid
graph TD
    User["🌐 Trình Duyệt / Di Động / Đa Tab"]
    
    subgraph Cloud_Production["☁️ Cloud Production Ecosystem"]
        Vercel["🖼️ Vercel Edge Network (Frontend CDN)<br/>HTML5 / CSS3 / Vanilla JS ES6"]
        Render["⚙️ Render.com Container Service<br/>Spring Boot 3.2.4 (Java 21 JRE Alpine)"]
        CleverCloud["🗄️ Clever Cloud (France)<br/>PostgreSQL 15 Managed DB"]
    end

    User -->|HTTPS :443| Vercel
    User -->|WSS Realtime :443| Render
    User -->|REST API :443| Render
    Render -->|JDBC SSL :50013| CleverCloud
```

- **Frontend:** HTML5 Semantic, Vanilla CSS3 (Glassmorphism & Natural Emerald Palette), Vanilla JavaScript ES6 Modules.
- **Backend:** Java 21 LTS, Spring Boot 3.2.4 (Spring Web, Spring WebSocket, Spring Data JPA, HikariCP, Lombok, Jackson).
- **Concurrency & State:** Quản lý trạng thái bàn cờ với `ConcurrentHashMap` và khóa đồng bộ hóa chống race-condition bằng `ReentrantLock`.
- **Database:** PostgreSQL 15 trên Clever Cloud với cơ chế connection pool tối ưu.
- **Containerization:** Docker Multi-stage build (Maven 3.9 builder $\rightarrow$ Eclipse Temurin 21 JRE Alpine), Nginx Alpine Reverse Proxy.
- **Audio Engine:** Web Audio API tự động tổng hợp sóng âm thanh thiên nhiên thời gian thực (không phụ thuộc file media ngoài).

## 📂 4. Cấu Trúc Thư Mục Dự Án

```text
GardenEmpireGame/
├── .agents/                         # Hệ thống quy chuẩn toàn dự án (Master Hub & Specialized Protocols)
│   ├── AGENTS.md                    # Hiến pháp chung & điều phối toàn dự án
│   ├── coding/coding_agents.md      # Quy chuẩn Lập trình Fullstack & Kiến trúc Game Engine
│   ├── frontend/frontend_designer.md # Quy chuẩn Thiết kế UI/UX & Deep Forest Glassmorphism
│   ├── test/test_agents.md          # Quy chuẩn Kiểm thử tự động, AAA, E2E & Visual/OCR
│   └── commit/commit_agents.md      # Quy chuẩn Conventional Commits & Semantic Versioning
├── .doc/                            # Tài liệu dự án & hướng dẫn chi tiết
│   ├── changelogs.md                # Nhật ký thay đổi & lịch sử phát hành phiên bản
│   ├── how_to_play.md               # Cẩm nang luật chơi Splendor & cơ chế Garden Empire
│   └── revelant_links.md            # Tổng hợp liên kết tham khảo & tài nguyên
├── .env.example                     # File mẫu biến môi trường (Database, Port)
├── .gitattributes                   # Chuẩn hóa line-endings (LF/CRLF) và tệp nhị phân
├── .gitignore                       # Loại trừ build artifacts, IDE, .env
├── docker-compose.yml               # Cấu hình khởi chạy trọn gói Backend + Frontend Nginx
├── vercel.json                      # Cấu hình định tuyến triển khai Vercel CDN
├── README.md                        # Tài liệu hướng dẫn toàn diện dự án
│
├── client/                          # Giao diện Frontend (Vanilla Web)
│   ├── index.html                   # Trang chủ: Đặt tên biệt danh, chọn linh vật vườn
│   ├── lobby.html                   # Sảnh chờ: Duyệt phòng, tạo phòng, vào bằng mã code
│   ├── waiting-room.html            # Phòng chờ: Danh sách thành viên, quyền chủ phòng, kick & bắt đầu
│   ├── game.html                    # Bàn cờ chính: Hiển thị chợ cây, ngân hàng, thẻ đối thủ
│   ├── favicon.svg                  # Biểu tượng Favicon SVG vector 1:1 sắc nét
│   ├── favicon.png                  # Biểu tượng Favicon PNG 512x512
│   ├── robots.txt                   # Điều hướng bot tìm kiếm (Google, Bing)
│   ├── sitemap.xml                  # Sơ đồ trang web chuẩn SEO
│   ├── Dockerfile                   # Nginx Alpine phục vụ static files & reverse proxy
│   ├── nginx.conf                   # Cấu hình reverse proxy /api và /ws
│   ├── assets/
│   │   └── images/
│   │       ├── garden_empire.jpg    # Banner xem trước chuẩn 1200x675 (~250KB) cho Zalo, Facebook
│   │       ├── garden_empire.png    # Ảnh poster sinh thái chất lượng cao
│   │       └── plants/              # Bộ sưu tập 90 ảnh thực tế cho thẻ cây Tier 1, 2, 3 (.webp & .png)
│   ├── css/
│   │   ├── common.css               # Hệ màu thiên nhiên, tokens, version badge, layout glassmorphism
│   │   ├── index.css                # Style thẻ đăng nhập & avatar picker
│   │   ├── lobby.css                # Style thẻ phòng ngang, bảng điều khiển sảnh
│   │   ├── waiting-room.css         # Style phòng chờ: Danh sách người chơi, huy hiệu chủ phòng
│   │   └── game.css                 # Bàn cờ, thẻ cây 3 tầng, ngân hàng ngọc, bảng đối thủ
│   └── js/
│       ├── config.js                # Tự động nhận diện môi trường (Local / Docker / Render Cloud)
│       ├── main.js                  # Xử lý đăng nhập khách & lưu trữ linh vật
│       ├── api/roomApi.js           # Giao tiếp REST API tạo phòng, vào phòng, kick, rời phòng
│       └── ui/
│           ├── BoardUI.js           # Điều phối toàn bộ sự kiện và hoạt ảnh bàn cờ
│           ├── PlantCardUI.js       # Render chợ cây 3 Tier, gán ảnh thực tế 90 thẻ & dialog mua/giữ
│           ├── ChatUI.js            # Khung chat trực tuyến, phím tắt Enter, unread badge, auto-scroll
│           ├── GameLogUI.js         # Nhật ký hành động ván đấu, collapsible ticker, token badge highlight
│           ├── LobbyUI.js           # Render danh sách phòng và cập nhật sảnh chờ
│           ├── WaitingRoomUI.js     # Điều khiển phòng chờ: Host controls, kick ban, WebSocket sync
│           ├── PlayerUI.js          # Render kho thẻ, token cầm tay và điểm số người chơi
│           └── ResourceUI.js        # Render ngân hàng ngọc & trạng thái chip năng lượng
│
├── tests/                           # Kịch bản kiểm thử đơn vị (Unit) & tích hợp (E2E)
│   ├── test_plant_card_ui.js        # Kiểm thử 90 thẻ ảnh thực tế, getTierImage, getCardImage, DOM (22 tests)
│   ├── test_player_box_ui.js        # Kiểm thử UI 5 phân khu Players' Box & 6 loại token (46 tests)
│   ├── test_chat_toggle_ui.js       # Kiểm thử nút thu gọn/mở rộng chat, ticker bar, icon duplicate (10 tests)
│   ├── test_endgame_announcement_ui.js # Kiểm thử Pop-up vinh danh, Tiebreaker & đếm ngược (15 tests)
│   ├── test_game_log_toggle_3_recent.js # Kiểm thử hiển thị 3 log gần nhất & Full Logs Modal (4 tests)
│   ├── test_multi_tab.js            # Kịch bản kiểm thử E2E giả lập đa người chơi
│   ├── test_game_action_logs_e2e.js # Kịch bản kiểm thử E2E đồng bộ nhật ký hành động đa tab
│   └── test_in_game_chat_e2e.js     # Kịch bản kiểm thử E2E khung chat đa tab, chống spam và bảo mật XSS
│
└── server/                          # Máy chủ Backend (Spring Boot 3.2.4)
    ├── pom.xml                      # Quản lý Maven dependencies (Web, WebSocket, JPA, Postgres)
    ├── Dockerfile                   # Multi-stage build (Maven 3.9 -> JRE 21 Alpine)
    └── src/main/java/com/gardenempire/
        ├── GardenEmpireApplication.java # Entry point & kích hoạt @EnableScheduling
        ├── config/                  # Cấu hình WebSocket, CORS, Jackson
        ├── controller/              # REST Endpoints: /api/rooms, /api/games
        ├── dto/                     # Data Transfer Objects: CreateRoomRequest, KickRequest...
        ├── game/                    # GameEngine, CardCatalog, Deck, Player, TokenBank
        ├── room/                    # Room, RoomManager, RoomStatus
        ├── service/                 # GameService, RoomService, RoomCleanupService
        └── websocket/               # GameWebSocketHandler, GameMessageHandler
```

---

## 💻 5. Hướng Dẫn Cài Đặt & Chạy Môi Trường Local

### Yêu Cầu Tiên Quyết:
- **Git** đã cài đặt.
- **Docker Desktop** (nếu chạy bằng Docker) HOẶC **Java 21 LTS & Maven 3.9+** (nếu chạy trực tiếp).

---

### Cách 1: Chạy 1-Click Bằng Docker Compose (Khuyên dùng)
Toàn bộ hệ thống Backend Java 21 và Frontend Nginx sẽ tự động build và chạy trong mạng ảo:

```bash
# 1. Clone repository
git clone https://github.com/Sleepy2608/GardenEmpireGame.git
cd GardenEmpireGame

# 2. Khởi chạy toàn bộ hệ thống
docker compose up -d --build
```
- 🌐 **Truy cập game ngay tại:** [http://localhost:3000](http://localhost:3000)
- ⚙️ **Backend REST API:** [http://localhost:8080/api/rooms](http://localhost:8080/api/rooms)

---

### Cách 2: Chạy Thủ Công Không Dùng Docker

#### 1. Khởi động Backend (Spring Boot):
```bash
cd server
mvn spring-boot:run
```
*(Backend sẽ lắng nghe tại cổng `http://localhost:8080` và WebSocket `ws://localhost:8080/ws/game`).*

#### 2. Khởi động Frontend:
Mở thư mục `client/` bằng bất kỳ Static HTTP Server nào (ví dụ: Live Server trên VS Code, hoặc dùng Node):
```bash
npx serve client -p 3000
```
Truy cập [http://localhost:3000](http://localhost:3000) để trải nghiệm game.

---

## 🌐 6. Triển Khai Production & Cloud Hosting

Dự án hiện đã được đóng gói và triển khai thành công trên môi trường đám mây:

1. **Frontend (Vercel CDN):**
   - URL: [https://garden-empire-game.vercel.app](https://garden-empire-game.vercel.app)
   - Tự động CI/CD khi có commit đẩy lên nhánh `main`.
2. **Backend (Render.com Web Service):**
   - URL: [https://gardenempiregame.onrender.com](https://gardenempiregame.onrender.com)
   - Chạy container Docker Java 21, tích hợp endpoint siêu nhẹ `/api/rooms/ping` (kết hợp Cron-job 10 phút/lần) giữ ấm máy chủ 24/7 và duy trì WebSocket ping/pong ổn định.
3. **Database (Clever Cloud PostgreSQL):**
   - Lưu trữ dữ liệu và kiểm soát connection pool qua biến môi trường an toàn:
     - `SPRING_DATASOURCE_URL`
     - `SPRING_DATASOURCE_USERNAME`
     - `SPRING_DATASOURCE_PASSWORD`

---

## 🧪 7. Kiểm Thử Tự Động (Testing & E2E)

Dự án bao gồm bộ kiểm thử tự động toàn diện:

### 1. Unit & Integration Tests (Spring Boot):
```bash
cd server
mvn test
```
*Kết quả:* **35/35 Unit & Integration Tests PASS 100%**.

### 2. Frontend UI & Logic Unit Tests:
```bash
node tests/test_plant_card_ui.js
node tests/test_player_box_ui.js
node tests/test_chat_toggle_ui.js
node tests/test_game_log_toggle_3_recent.js
node tests/test_endgame_announcement_ui.js
```
*Kết quả:* **97/97 Frontend Unit Tests PASS 100%**.

### 3. Multi-Tab E2E Simulation Tests:
- **Kiểm thử đa tab tổng thể (Phòng, bốc token, giữ bài, F5 reconnect):**
```bash
node tests/test_multi_tab.js
```
- **Kiểm thử đồng bộ thời gian thực Nhật ký hành động (Game Action Logs):**
```bash
node tests/test_game_action_logs_e2e.js
```
- **Kiểm thử đồng bộ khung chat trực tuyến (In-Game Chat Box, anti-spam, XSS sanitization, unread badge):**
```bash
node tests/test_in_game_chat_e2e.js
```
*Kết quả:* **100% kịch bản E2E PASS thành công**.

---

> 📊 **Tổng kết độ phủ kiểm thử:** Toàn bộ hệ thống đạt **132/132 Automated Unit & Integration Tests PASS 100%** cùng bộ 3 kịch bản kiểm thử E2E WebSocket đa tab đồng bộ hoàn hảo.

---

## 📜 Giấy Phép & Bản Quyền

Dự án được xây dựng phục vụ mục đích học tập và nghiên cứu công nghệ game thời gian thực.
- **Cảm hứng lối chơi:** Lấy cảm hứng từ kiệt tác board game **Splendor** (Marc André).
- **Tác quyền âm nhạc:** Nhạc nền thời kỳ Phục Hưng (*Willow and the Light*, *Angevin B*, *Suonatore di Liuto*, *Master of the Feast*, *The Curtain Rises*) sáng tác bởi **Kevin MacLeod** ([incompetech.com](https://incompetech.com)), cấp phép theo chuẩn quốc tế **Creative Commons: By Attribution 4.0 (CC-BY 4.0)**.
- **Tác giả:** [Nguyen Le Huy Tam (@Sleepy2608)](https://github.com/Sleepy2608)

---

<div align="center">
   🌿<b> Garden Empire Game </b>🌿
</div>