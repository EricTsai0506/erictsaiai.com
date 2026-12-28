# erictsaiai.com

Eric Tsai 的個人網站：教人如何應用 AI。用白話整理 GitHub 熱門工具，另有每週市場週報。

- 首頁：`index.html`
- 文章：`posts/`
- 樣式：`style.css`（全站共用）、`assets/site.js`（複製按鈕、點店家、目錄）
- 圖：`assets/covers/`（文章封面）、`assets/share/`（分享用的圖）、`assets/tools/`、`assets/steps/`
- 找不到頁面：`404.html`
- 部署：推到 `main` 就會自動更新網站。目前由 GitHub Pages 服務，正在搬到 Cloudflare
- Cloudflare 的設定：`wrangler.jsonc`；不放上網的檔案列在 `.assetsignore`

## 新增一篇文章

1. 複製 `posts/` 裡同類型的文章來改。教學固定六段：這是什麼／適合誰／怎麼裝／實際怎麼用／要注意什麼／一句話結論。
2. 封面放 `assets/covers/`（1200×675），分享圖放 `assets/share/`（1200×630）。
3. 首頁對應的專區加一張卡片，最新的放最上面。站內連結寫 `posts/檔名`，不用加 `.html`。教學區只有最新一篇用 `card new`，其他用 `card`。
4. 數字、價格、指令先查證，文末附來源和日期。

改了 `style.css` 或 `assets/site.js` 時，把每一頁引用它們的 `?v=2` 加一，看過舊版的人才會馬上看到新樣式。
