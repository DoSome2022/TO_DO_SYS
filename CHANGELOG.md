# TO_DO_SYS 專案變更紀錄（完整版）

- **專案路徑**：`/Users/user/Documents/Web_project/Lovely/Lovely_1020/TO_DO_SYS`
- **技術棧**：Next.js 16 + tRPC v11 + Prisma 7（PostgreSQL）+ NextAuth + nodemailer
- **紀錄日期**：2026-10-22

---

## 一、客戶申請確認 Email（申請提交後寄確認信）

### 修改檔案（3 個）

| 檔案 | 修改內容 |
|---|---|
| `server/routers/customer.ts` | `submitApplication` 新增 `email` 欄位；申請建立成功後以 nodemailer 寄送確認信 |
| `src/app/customer/apply/page.tsx` | 申請表單新增「Email」輸入欄位（必填） |
| `server/routers/auth.ts` | 「忘記密碼」寄信帳戶改用 `GMAIL_USER2` / `GMAIL_APP_PASSWORD2` |

### 說明
- 寄信使用 nodemailer + Gmail App Password。
- 寄件帳戶：環境變數 `GMAIL_USER2`（adminlovelytour@gmail.com）+ `GMAIL_APP_PASSWORD2`。
- 寄信以 `try/catch` 包覆，失敗不影響申請提交，僅在主控台記錄錯誤。
- 收件人 = 申請者在表單填寫的 Email。

---

## 二、公告系統（Admin 發佈、客戶查看）— 全新功能

### 1. 資料模型（新增 1 張表）

`prisma/schema.prisma` 檔案末尾新增 `Announcement` model（未動任何現有 model）：

| 欄位 | 型別 | 說明 |
|---|---|---|
| `id` | String (cuid) | 主鍵 |
| `title` | String | 標題 |
| `content` | Text | 內容 |
| `isPublished` | Boolean | 是否發布（預設 true） |
| `createdByName` | String? | 發佈者姓名 |
| `createdAt` / `updatedAt` | DateTime | 時間戳 |

### 2. 後端 API（新增 + 註冊）

| 檔案 | 內容 |
|---|---|
| `server/routers/announcement.ts`（新增） | `listPublished`、`getById`（公開）；`listAll`、`create`、`update`、`togglePublished`、`delete`（adminProcedure） |
| `server/index.ts` | 加 1 行 import + 1 行 `announcement: announcementRouter` 註冊 |

### 3. 前端頁面（新增 2 頁）

| 檔案 | 用途 |
|---|---|
| `src/app/admin/announcements/page.tsx` | Admin 公告管理頁（新增／編輯／刪除／發布／下架） |
| `src/app/customer/announcements/page.tsx` | 客戶查看公告頁（黑金風格，點擊展開） |

### 4. 導覽入口（各加 1 項）

| 檔案 | 修改 |
|---|---|
| `src/components/Nabar/AdminNavbar.tsx` | ADMIN「系統管理」群組新增「公告管理」 |
| `src/components/Nabar/MainNavbar.tsx` | 客戶登入後新增「查看公告」 |

### 注意事項
- 需執行 `npx prisma db push` + `npx prisma generate`（新增 `Announcement` 表與 Prisma Client 型別）。

---

## 三、AVIF → PNG 圖片轉換

### 1. 程式碼引用更新（`.avif` → `.png`）

| 檔案 | 修改 |
|---|---|
| `src/app/aboutus/page.tsx` | `about.avif` → `about.png` |
| `src/app/service/page.tsx` | 3 處（Service_production / Service_VR1 / Service_VR2） |
| `src/components/Nabar/MainNavbar.tsx` | `logo.avif` → `logo.png` |

