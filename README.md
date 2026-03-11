# Hans 個人履歷網站

使用 React + Vite 打造的單頁履歷，可部署至 GitHub Pages。**響應式設計，電腦與手機都能順暢瀏覽。**

## 環境需求

- Node.js 18+
- npm 或 yarn

## 本地開發

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev
```

瀏覽器開啟 http://localhost:5173 即可預覽。

## 建置

```bash
npm run build
```

產出的靜態檔案在 `dist/` 資料夾。

本地預覽建置結果：

```bash
npm run preview
```

## 部署到 GitHub Pages

### 方式一：GitHub Actions（建議）

專案已包含 workflow：推送程式碼後會自動建置並部署到 GitHub Pages。

1. 在 GitHub 建立新儲存庫（例如 `hans_cv`），並推送程式碼：

   ```bash
   git init
   git add .
   git commit -m "Initial commit: React 履歷網站"
   git branch -M main
   git remote add origin https://github.com/你的帳號/hans_cv.git
   git push -u origin main
   ```

2. 到儲存庫 **Settings** → **Pages**：
   - **Source** 選 **GitHub Actions**。

3. 之後每次推送到 `main` 都會自動部署。  
   **網址**：`https://你的帳號.github.io/hans_cv/`  
   用手機開啟上述網址即可查看，版面會自動適應螢幕寬度。

### 方式二：手動部署

1. 執行 `npm run build`。
2. 若網址是 `username.github.io/hans_cv/`，請在 `vite.config.js` 將 `base` 改為 `'/hans_cv/'`。
3. 在 **Settings** → **Pages** 選擇 **Deploy from a branch**，分支選 `gh-pages`，資料夾選 `/ (root)`。
4. 使用套件 [gh-pages](https://www.npmjs.com/package/gh-pages) 將 `dist` 推到 `gh-pages` 分支（可寫在 `package.json` 的 `deploy` script）。

## 自訂內容

請編輯 `src/App.jsx`：

- **navLinks**：導覽列連結
- **hero**：姓名、一句話介紹
- **about**：自我介紹（可直接改 JSX 段落）
- **experiences**：工作經歷（時間、職位、公司、描述）
- **skills**：技能陣列
- **education**：學歷
- **contactLinks**：Email、GitHub、LinkedIn 等

樣式在 `src/index.css`，開頭有 CSS 變數可調整顏色與字型。

## 專案結構

```
hans_cv/
├── index.html          # Vite 入口
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx       # React 入口
│   ├── App.jsx        # 主頁與內容
│   └── index.css      # 全域樣式
└── README.md
```
