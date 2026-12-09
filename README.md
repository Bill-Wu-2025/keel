# Keel

給 Grok Build 工作階段用的三步驟：先規劃，再自己做過一次驗證，然後才寫發布說明。

這份網站程式不呼叫模型，不會代訪客使用創作者的模型額度。它只在瀏覽器裡，把一份簡短需求整理成可複製的文字。訪客之後自行貼進 Grok，才會在自己的帳號中進行建置。

## 正式網站與相關作品

- [Keel 正式網站](https://river-pepper-forge-brick.grok.me/)：填寫需求、複製規劃與驗證文字、下載完整需求包。
- [Shipcast 正式網站](https://berry-eagle-hazel-raven.grok.me/)與[原始碼](https://github.com/Bill-Wu-2025/shipcast)：整理專案的 X 分享材料。

Keel 與 Shipcast 是兩個獨立作品，使用不同的網站網址與原始碼儲存庫。此儲存庫保留 Keel 的乾淨原始碼，不包含 Grok 平台的預覽外殼；推送程式碼本身不會更新上述正式網站，也不會覆蓋 Shipcast。

Built with Grok Build（使用 Grok Build 建置）。正式頁的實測範圍與未驗證項目見 [公開網站驗證紀錄](docs/PUBLISHED_VERIFICATION.md)。`KEEL_REVIEW.md` 保留原交付時的歷史檢查，不應當作目前發布狀態。

## 這份原始碼裡有什麼

- `src/App.tsx`、`src/slip.tsx`、`src/copy-button.tsx`：網頁。左邊填需求，右邊印出規劃、驗證、發布，以及完整包。
- `src/keel.ts`：建置需求包產生器。名稱或那一句說明是空的時，不印出半成品。
- `.grok/skills/keel-plan/SKILL.md`：Plan（規劃）。
- `.grok/skills/keel-prove/SKILL.md`：Prove（驗證）。
- `.grok/skills/keel-publish/SKILL.md`：Publish（發布）。

網頁上複製出去的三份技能，與這三個檔案是同一份文字。`npm test` 會核對。

## 在自己的電腦執行

需要 Node.js 22.12 或更新版本。測試指令需要 Node 的 TypeScript 型別移除功能，不能使用 Node.js 20。各輪實際使用的環境與測試結果，請分別查閱對應檢查紀錄。

```bash
npm ci
npm test
npm run dev
```

瀏覽器打開 http://127.0.0.1:5173 。`npm run dev` 會先建置，再提供正式靜態檔預覽；不使用需要內嵌腳本及 WebSocket 連線的開發熱更新。修改程式後重新執行這個指令並重新整理，CSP 不因開發預覽而放寬。

要產出可上傳的靜態檔：

```bash
npm run build
```

建置會檢查原始 HTML 的 CSP、做 TypeScript 型別檢查，再檢查 `dist/` 裡每個 HTML 的 CSP。政策遺失、被移到其他元素後面、被放寬，或混入內嵌／外站腳本時，建置會失敗。這是檔案檢查，不能取代發布後的瀏覽器驗證。

結果在 `dist/`。用靜態網站主機提供這個目錄即可，沒有應用後端。資源使用相對路徑，能部署在根網址或子目錄。請透過 HTTP/HTTPS 開啟，不要直接雙擊 HTML 檔案。建置會自動把 `LICENSE`、`NOTICE`、`LICENSE_SCOPE.md` 與 `THIRD_PARTY_LICENSES.md` 複製進成品目錄，保留自有材料與第三方函式庫、字型的授權資訊。

## 怎麼使用

1. 在 Grok Build 網頁建置工作階段使用時，可以直接複製、貼上需求包；不需要先安裝技能。若使用終端介面，請參照下方的技能路徑說明。
2. 或開啟這個網站。預設載入的是 Keel 自己的簡介。改名稱與那一句說明，右邊的文字會重寫。選 Game 時，規劃與驗證會多一條：往前走時按 A 必須左轉。
3. 複製 Plan，貼進 Grok Build，作為該次工作階段的第一則指示。先不要加其他功能清單。
4. 畫面做出來之後，依 Prove 自己操作一次。頁面有載入不算完成。
5. 通過之後才填 Publish：公開連結、說明文件第一句、一則分享、以及申請句（若你要申請）。申請句是草稿，方括號內的連結與回饋必須改成自己的真實資料；它不會代你送出申請。

整份需求表單（名稱、說明、對象、第一個操作、種類、排除範圍與完成條件）嘗試儲存在這台瀏覽器的 localStorage，鍵名是 `keel-brief-v1`。儲存失敗會提示，仍可編輯、複製及下載。沒有帳號，也沒有上傳需求的功能。

自動複製成功才顯示 Copied（已複製）。若兩種剪貼簿方法都失敗，按鈕下方會提供可選取的文字框，請手動複製。

目前 Game（遊戲）範本保留原交付中的「前進時按 A 左轉」檢查；這不是所有遊戲的通則。若作品不是採用這種控制方式，使用前必須把該條改成作品實際約定的操作。

## 技能適用範圍

這三份技能沒有獨立版號。

Grok 官方文件將以下探索路徑列在 Terminal UI（終端介面）的說明中：

- 每個技能是一個檔案，路徑為 `.grok/skills/<名稱>/SKILL.md`。
- 檔案開頭是 YAML，至少要有 `name` 與 `description`。

官方文件：https://docs.grok.com/build/features/skills-plugins-marketplaces

本次確認的是技能檔存在、正文與網頁複製內容逐字一致。沒有實測 Grok 終端介面的探索、載入及遵循，也沒有實測網頁建置平台會自動載入這些路徑；不能把三份檔案存在當成技能已在平台運作的證據。

The Slip（需求包產生器）依相同三階段方法產生較短的需求包，並不是把三份技能檔原文直接填入變數。直接貼文字的操作不依賴技能自動載入。

不適用：

- 一般 Grok 聊天視窗。那裡不會因為你放了這三個檔就自動改流程。
- xAI API，或其他會由網站代你呼叫模型的接法。Keel 沒有這種接法。
- Shipcast 的「貼回 Grok 回覆」欄位；該欄位需要五則貼文的專用標記格式，不能直接放入 Keel 需求包。可以用 Keel 規劃 Shipcast，也可以用 Shipcast 準備 Keel 的分享材料，兩者的輸入格式仍各自獨立。

若以後 Grok Build 不再讀這個路徑，三份檔的正文仍可整份貼上使用。網頁印出的需求包也是貼上用的，不依賴技能檔是否被自動讀取。

## CSP 瀏覽器鎖

原始碼與套件沒有模型 SDK、金鑰或應用後端；字型跟著網站檔案提供，不使用字型 CDN。每個 HTML 的 `<head>` 第一個元素是以下 Content-Security-Policy（內容安全性政策）：

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src 'none'; worker-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'">
```

- Keel 不需要 GitHub API，因此 `connect-src 'none'` 禁止頁面的程式連線，包含外站與同源轉接網址；不提供開啟 AI 或放寬鎖的選項。
- 同源腳本、樣式、字型與圖示仍會正常載入。這項政策不是「所有網路檔案都禁止載入」。
- 本機文字處理、localStorage、剪貼簿及 Blob 文字檔下載，不需要程式連線例外；剪貼簿仍受瀏覽器權限影響。
- `scripts/` 只有建置與檢查工具，不是網站後端，也不會放進靜態發布成品。
- 只要發布頁保留這項政策，新增的 fetch、XHR、WebSocket 等程式連線也會被限制。能修改並重新發布 HTML 的人仍可能移除政策，因此每次發布都要重查，不能宣稱永久不可更改。

### 每次發布後檢查

1. 確認公開頁的 `<head>` 第一個元素仍是上述 CSP。
2. 在公開頁的開發者主控台測試外站及同源轉接連線，例如 `fetch("https://api.x.ai/v1/models")` 與 `fetch("/api/test")`。兩者都必須顯示 Content Security Policy（內容安全性政策）阻擋；404、斷線或單純 Failed to fetch 不足以算通過。
3. 確認需求產生、手動／自動複製、文字檔下載與手機畫面。不要為了修功能放寬 CSP。

Keel 已發布在上述正式網址。2026-12-09 已獨立檢查公開 HTML、實際瀏覽器中的 CSP 位置，以及需求編輯、正常複製、下載、重新載入還原等操作。正式頁主控台的兩個負面連線測試，以及 375px 手機尺寸，在這份獨立檢查中仍為未驗證；不能把自動檔案檢查或本機測試改列為正式網站通過。詳細證據與限制見 [公開網站驗證紀錄](docs/PUBLISHED_VERIFICATION.md)。

政策依據：https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src

## 授權範圍

本專案中，維護者有權授權的自有材料採用 PolyForm Noncommercial 1.0.0（PolyForm 非商用授權 1.0.0）。在條款允許的用途內，可以使用、修改及散布，並須保留授權與必要聲明。條款另允許其列明的慈善、教育、公共研究、公共安全或健康、環保及政府機構用途，本專案保留這些原有例外。

完整英文條款見 [LICENSE](LICENSE)，中文適用範圍與例外見 [LICENSE_SCOPE.md](LICENSE_SCOPE.md)，必要聲明見 [NOTICE](NOTICE)。第三方原始授權保留在 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。

這是公開原始碼、限制用途的授權。提交修改、採用與重新發布的流程見 [CONTRIBUTING.md](CONTRIBUTING.md)；外部副本不會自動更新維護者的正式網站。
