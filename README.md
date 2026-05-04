# ⚛️ React フォーム入力 学習サンプル

React のフォーム入力パターンを5つのサンプルで学べるプロジェクトです。

## 🚀 セットアップ

```bash
# このフォルダに移動
cd reactform

# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで http://localhost:5173 を開いてください。

---

## 📚 学習内容

### ① 基本フォーム (`01_BasicForm.jsx`)
- `useState` でフォームの値をオブジェクトで管理
- `onChange` ハンドラで入力値を state に反映
- `input.name` 属性を使った汎用ハンドラ
- `e.preventDefault()` でページリロードを防ぐ

### ② バリデーション (`02_ValidationForm.jsx`)
- バリデーション関数を純粋関数として分離
- `errors` state でエラーメッセージを管理
- `touched` state で「触れたフィールドのみエラー表示」
- `onBlur` でバリデーションを実行
- 文字数カウンター

### ③ セレクト・チェックボックス・ラジオ (`03_SelectCheckboxRadio.jsx`)
- `<select>` の値管理（文字列）
- チェックボックス（複数選択）→ **配列**で管理
- ラジオボタン（単一選択）→ **文字列**で管理
- ファイル入力（`e.target.files`）

### ④ 動的フォーム (`04_DynamicForm.jsx`)
- 配列 state でフィールドを動的追加・削除
- `map` で特定フィールドを更新
- `filter` で要素を削除
- `key` にはユニークIDを使う（index はNG）

### ⑤ 制御 vs 非制御 (`05_ControlledUncontrolled.jsx`)
- **制御コンポーネント**: `value` + `onChange` で React が管理
- **非制御コンポーネント**: `useRef` で DOM を直接参照
- `useRef` によるフォーカス制御
- 両者のメリット・デメリット比較表

---

## 📁 ファイル構成

```
reactform/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx           ← タブナビゲーション
    ├── index.css         ← 共通スタイル
    └── components/
        ├── 01_BasicForm.jsx
        ├── 02_ValidationForm.jsx
        ├── 03_SelectCheckboxRadio.jsx
        ├── 04_DynamicForm.jsx
        └── 05_ControlledUncontrolled.jsx
```
