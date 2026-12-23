# 簡報配配看
1,774 款會動的簡報模板、112 種內頁，每款都附 30 頁範例。可換配色、字型、版面、特效與轉場，匯出 HTML、PPTX、PDF，或匯出接力包交給 AI 繼續做。

雙擊 `index.html` 就能用，不需安裝或伺服器。中文字型來自 Google Fonts，離線時改用 Windows 內建字型。

- `js/themes.js`：模板、配色、字型。新增模板＝加一筆 `add(代號, 名稱, 分類, 七色, 字型, {box, pad, cover, page…})`；美術只用色票 c，不可畫進 box（封面文字區）與 pad 以內（內頁）。
- `js/pack.js`：200 款趣味模板（恐怖、搞笑、梗圖、動物、美食、奇幻、節慶、生活）。新增一款＝加一行 `a(代號,名稱,[底,字,主,輔,場景色],字型,場景,主角插圖)`；25 種場景在 SC，已保證不碰文字區。
- `js/worlds.js`：300 款構圖模板（60 種構圖 × 5 款，代號 `w-構圖1~5`）。`k(代號,分類,{b 封面文字區,d 內頁邊界,c 封面畫法,p 內頁畫法},'名稱 圖示 字型 色號,…')`；裝飾不可進入 b 與 d 以內。
- `js/lay.js`：版面骨架 ST（15）、項目排法 AR（16）、頁面節奏 RH（5）、每款 30 頁範例 demo(序號)與 53 種內頁 `add(代號,名稱,分類,{…})`。
- `js/acad.js`：教育主題／研究所報告／論文口試 150 款（30 種構圖，用 worlds.js 的 `k()`）。`js/laya.js`：33 種學術與教學內頁。`js/demoa.js`：這三類的 30 頁範例（10 個主題 × 5 種報告型態；不進匯出檔）。
- `js/mega.js`：1,000 款（50 種主視覺 V × 20；8 種封面擺法 CV × 8 種內頁邊飾 ED × 6 種花紋 pat）。新增主視覺＝在 V 加一筆，畫在 ±280 × ±300 內。
- `js/fx.js`：背景特效 FX、轉場 TR、進場 EN。特效會自動避開文字。
- `js/deck.js`：版型 L、渲染、播放器、JSON 清理。匯出的 HTML 內含 themes、pack、worlds、acad、mega、lay、laya、fx、deck。
- `js/export.js`：HTML／PPTX／PDF／JSON／AI 接力包。
- `js/app.js`、`css/app.css`：操作介面。`css/app.css` 的 class 不可與投影片撞名。
- 播放鍵：→／空白／PageDown 下一步，←／PageUp 上一頁，O 總覽，B 黑幕，N 講稿視窗，F 全螢幕，Esc 離開。

範例裡的數據、受訪者語句都是示範用，不是真實資料。

第三方：`vendor/pptxgen.bundle.js` 為 [PptxGenJS](https://github.com/gitbrent/PptxGenJS) 3.12.0（MIT）；字型由 Google Fonts 載入。
