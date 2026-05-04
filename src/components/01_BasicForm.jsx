/**
 * ① 基本フォーム
 * =========================================================
 * 学習ポイント:
 *   1. useState でフォームの値をオブジェクトで一括管理する
 *   2. onChange ハンドラで入力値を state に反映する
 *   3. input の name 属性を利用して汎用ハンドラを1つにまとめる
 *   4. onSubmit + e.preventDefault() でページリロードを防ぐ
 *   5. 送信後にフォームをリセットする
 * =========================================================
 */
import { useState } from 'react'

// フォームの初期値を定数として定義しておくとリセット時に便利
const INITIAL_STATE = {
  name: '',
  email: '',
  age: '',
  message: '',
}

export default function BasicForm() {
  // ✅ POINT 1: 複数のフィールドを1つのstateオブジェクトで管理
  const [formData, setFormData] = useState(INITIAL_STATE)
  const [submitted, setSubmitted] = useState(null)

  // ✅ POINT 2: 汎用 onChange ハンドラ
  //   e.target.name  → どのフィールドが変更されたか（input の name 属性）
  //   e.target.value → 新しい入力値
  //   スプレッド構文 {...prev} で他のフィールドをそのままコピーし、
  //   [name]: value で変更されたフィールドだけを上書き
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // ✅ POINT 3: フォーム送信ハンドラ
  const handleSubmit = (e) => {
    e.preventDefault() // ← ブラウザのデフォルト動作（ページ遷移）を防ぐ！
    console.log('送信データ:', formData)
    setSubmitted({ ...formData })
    setFormData(INITIAL_STATE) // 送信後にフォームをリセット
  }

  const handleReset = () => {
    setFormData(INITIAL_STATE)
    setSubmitted(null)
  }

  return (
    <>
      <h2 className="sample-title">📝 基本フォーム（useState）</h2>
      <p className="sample-desc">
        最もシンプルなフォームパターンです。<code>useState</code> で各入力値を管理し、
        <code>onChange</code> で即座に state を更新します（制御コンポーネント）。
      </p>

      <div className="hint-box">
        <strong>💡 ポイント: input の name 属性と state のキーを揃える</strong>
        汎用ハンドラ1つで全フィールドを処理できます。
        <code>{'const handleChange = (e) => setFormData(prev => ({...prev, [e.target.name]: e.target.value}))'}</code>
      </div>

      <form onSubmit={handleSubmit}>

        {/* ── テキスト入力 ── */}
        <div className="form-group">
          <label className="form-label">
            お名前 <span className="required">*</span>
          </label>
          {/* ← state のキー "name" と一致させる */}
          {/* ← 制御コンポーネント: value は state から */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="例: 山田 太郎"
            className="form-input"
            required
          />
        </div>

        {/* ── メール入力 ── */}
        <div className="form-group">
          <label className="form-label">
            メールアドレス <span className="required">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="例: yamada@example.com"
            className="form-input"
            required
          />
        </div>

        {/* ── 数値入力 ── */}
        <div className="form-group">
          <label className="form-label">年齢</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="例: 30"
            min="0"
            max="120"
            className="form-input"
          />
        </div>

        {/* ── テキストエリア ── */}
        <div className="form-group">
          <label className="form-label">メッセージ</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="自由にメッセージを入力してください"
            className="form-textarea"
          />
        </div>

        {/* デバッグ: 現在の state をリアルタイムで確認 */}
        <div style={{ fontSize: '0.8rem', color: '#a0aec0', marginBottom: '16px', background: '#f7fafc', padding: '10px', borderRadius: '8px' }}>
          🔍 現在の state（入力するとリアルタイムで変化します）:<br />
          <code style={{ wordBreak: 'break-all' }}>{JSON.stringify(formData)}</code>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">送信する</button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>リセット</button>
        </div>
      </form>

      {/* 送信結果表示 */}
      {submitted && (
        <div className="result-box">
          <h3>✅ 送信されたデータ</h3>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </>
  )
}
