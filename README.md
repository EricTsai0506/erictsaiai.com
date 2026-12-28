# erictsaiai.com

Eric Tsai 的個人網站：教人如何應用 AI。用白話整理 GitHub 熱門工具，另有每週市場週報。

- 首頁：`index.html`
- 文章：`posts/`
- 樣式：`style.css`（全站共用）、`assets/site.js`（複製按鈕、點店家、目錄）
- 圖：`assets/covers/`（文章封面）、`assets/share/`（分享用的圖）、`assets/video/`（影片封面）、`assets/tools/`、`assets/steps/`
- 影片：YouTube「小白AI日常」的長影片。`_redirects` 是影片說明欄用的短網址，`/v/作者-專案` 會轉到那一篇，還沒寫的先到教學文章清單。由 Cloudflare 讀，新增文章時多加一行
- 找不到頁面：`404.html`
- 部署：推到 `main`，Cloudflare Pages 就會自動更新網站。專案叫 `erictsaiai-com`，沒有建置指令，整個資料夾直接上線
- 備份：GitHub Pages 也還開著，內容一樣（短網址除外），所以 `CNAME` 要留著

## 新增一篇文章

1. 複製 `posts/` 裡同類型的文章來改。教學固定六段：這是什麼／適合誰／怎麼裝／實際怎麼用／要注意什麼／一句話結論。
2. 封面放 `assets/covers/`（1200×675），分享圖放 `assets/share/`（1200×630）。
3. 首頁對應的專區加一張卡片，最新的放最上面。站內連結寫 `posts/檔名`，不用加 `.html`。教學區只有最新一篇用 `card new`，其他用 `card`。
4. 數字、價格、指令先查證，文末附來源和日期。

改了 `style.css` 或 `assets/site.js` 時，把每一頁引用它們的 `?v=3` 加一，看過舊版的人才會馬上看到新樣式。
