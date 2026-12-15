# TO_DO_SYS 工作紀錄

## 15/12/2026 — 修復 OSS 上傳 + 合併 lovelytour 功能

### 一、修復 PM「交付成品」上傳失敗 (OSS 403 SignatureDoesNotMatch)

**問題**: 上傳任何檔案(包括圖片)都靜靜雞失敗 —
`getOssUploadSignature` 簽預簽名 URL 時冇包 Content-Type,
但前端 PUT 時有帶 `Content-Type` header,OSS 驗簽名時用實際 header 重新計算 → 403。
而且前端 fetch 冇檢查狀態碼,403 被吞咗,仲會照樣存一條死 record 落 DB。

**修復**:
| 檔案 | 改動 |
|---|---|
| `server/routers/deliverable.ts` | 簽名 API 接收 `contentType` 並一齊簽入 URL |
| `src/app/projects/[projectId]/_components/PhaseManager.tsx` | 傳 `contentType`(冇 extension 就 fallback `application/octet-stream`)、加 `res.ok` 檢查,失敗會彈明確錯誤訊息 |

已用真實 OSS 設定實測:簽名包 Content-Type 後 PUT 回 200 OK。

### 二、合併 lovelytour deploy 版功能(公告系統 + 確認 Email)

**來源**: `/Users/user/Desktop/lovelytour`(TO_DO_SYS 嘅 deploy 版,為 Lovely 客製化)

#### 1. 客戶申請確認 Email
| 檔案 | 改動 |
|---|---|
| `server/routers/customer.ts` | `submitApplication` 加 `email` 欄位;申請成功後用 nodemailer 寄確認信(失敗不影響申請) |
| `src/app/customer/apply/page.tsx` | 表單加 Email 輸入欄位(必填) |
| `server/routers/auth.ts` | 忘記密碼改用 `GMAIL_USER2`(fallback `GMAIL_USER`,兩邊環境都唔會壞) |

#### 2. 公告系統(全新功能)
| 檔案 | 改動 |
|---|---|
| `prisma/schema.prisma` | 新增 `Announcement` model(title/content/isPublished/createdByName) |
| `server/routers/announcement.ts` | 新 router:公開 `listPublished`/`getById` + admin CRUD |
| `server/index.ts` | 註冊 `announcement` router |
| `src/app/admin/announcements/page.tsx` | Admin 公告管理頁 |
| `src/app/customer/announcements/page.tsx` | 客戶查看公告頁 |
| `src/components/Nabar/AdminNavbar.tsx` | 「系統管理」加「公告管理」入口 |
| `src/components/Nabar/MainNavbar.tsx` | 客戶登入後加「查看公告」入口 |

> DB: `Announcement` 表已存在於 RDS(兩個項目共用同一個庫),`prisma db push` 係 no-op。

#### 未合併(留待決定)
- AVIF → PNG 品牌圖(logo/about/Service 係 Lovely 嘅圖,開發版用緊自己嘅 `logo.avif`)
- 「公司 / 機構名稱」→「稱呼」等 Lovely 字眼改動
- lovelytour 其餘財務/報價單樣式改動

### 三、PM 交付成品列表 — 圖片 hover 預覽

`PhaseManager.tsx`:滑鼠指住圖片檔名時,彈出跟住滑鼠浮動嘅預覽圖
- 最大 200×200px(應要求由 320px 調細)
- 只對圖片副檔名生效(png/jpg/jpeg/gif/webp/svg/avif/bmp),外部網址(Figma 等)唔會誤觸
- 近螢幕邊緣自動夾返入畫面,移開滑鼠即消失

### 其他

- lovelytour 目錄亦同步咗 OSS 上傳 fix(未 commit)
- 兩個項目 `tsc --noEmit` 均通過
