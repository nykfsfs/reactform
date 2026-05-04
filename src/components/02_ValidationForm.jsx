/**
 * ② バリデーション付きフォーム
 * =========================================================
 * 学習ポイント:
 *   1. バリデーション関数を純粋関数として外部に切り出す
 *   2. errors state でエラーメッセージを管理する
 *   3. touched state でUXを改善する（まだ触っていない項目はエラーを出さない）
 *   4. onBlur（フォーカスが外れた時）でバリデーションを実行する
 *   5. 文字数カウンターを実装する
 * =========================================================
 */
import { useState } from 'react'

// ✅ POINT 1: バリデーション関数を外部に分離（純粋関数 → テストしやすい）
//   引数: フォームの値オブジェクト
//   戻り値: エラーメッセージのオブジェクト（エラーがなければ空オブジェクト）
function validate(values) {
  const errors = {}

  // 名前
  if (!values.name.trim()) {
    errors.name = '名前を入力してください'
  } else if (values.name.trim().length < 2) {
    errors.name = '2文字以上で入力してください'
  }

  // メール（正規表現でフォーマットチェック）
  if (!values.email) {
    errors.email = 'メールアドレスを入力してください'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = '正しいメールアドレスの形式で入力してください'
  }

  // パスワード
  if (!values.password) {
    errors.password = 'パスワードを入力してください'
  } else if (values.password.length < 8) {
    errors.password = '8文字以上で入力してください'
  } else if (!/[A-Z]/.test(values.password)) {
    errors.password = '大文字を1文字以上含めてください'
  }

  // パスワード確認
  if (values.password && values.confirmPassword !== values.password) {
    errors.confirmPassword = 'パスワードが一致しません'
  }

  // 自己紹介（文字数上限）
  if (values.bio.length > 100) {
    errors.bio = '100文字以内で入力してください'
  }

  return errors
}

const INITIAL_VALUES = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  bio: '',
}

export default function ValidationForm() {
  const [values, setValues]     = useState(INITIAL_VALUES)
  const [errors, setErrors]     = useState({})

  // ✅ POINT 3: touched = 「一度でも触ったフィールド」を記録するフラグ
  //   まだ触っていないフィールドにはエラーを表示しないUXを実現する
  const [touched, setTouched]   = useState({})
  const [submitted, setSubmitted] = useState(null)

  // 入力変更: touched なフィールドのみリアルタイムバリデーション
  const handleChange = (e) => {
    const { name, value } = e.target
    const newValues = { ...values, [name]: value }
    setValues(newValues)
    // すでに触ったフィールドならリアルタイムで再検証
    if (touched[name]) {
      setErrors(validate(newValues))
    }
  }

  // ✅ POINT 4: onBlur = フォーカスが外れた時にフィールドを touched にする
  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(validate(values))
  }

  // 送信ハンドラ
  const handleSubmit = (e) => {
    e.preventDefault()
    // 全フィールドを touched にして最終チェック
    const allTouched = Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    setTouched(allTouched)
    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      // エラーなし → 送信（確認用パスワードは送信データから除外）
      const { confirmPassword, ...submitData } = values
      setSubmitted(submitData)
    }
  }

  // touched かつ エラーがある場合のみ表示
  const showError = (field) => touched[field] && errors[field]

  // フォーム全体が有効かどうか
  const isValid = Object.keys(validate(values)).length === 0

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
    setSubmitted(null)
  }

  return (
    <>
      <h2 className="sample-title">✅ バリデーション付きフォーム</h2>
      <p className="sample-desc">
        入力値を検証してエラーメッセージを表示します。
        <code>touched</code> フラグで「まだ触れていないフィールドにはエラーを出さない」
        UXを実装しています。
      </p>

      <div className="hint-box">
        <strong>💡 ポイント: touched フラグによるUX制御</strong>
        フォームを開いた直後から全フィールドにエラーを出すと不親切です。
        <code>onBlur</code> でフィールドを touched にし、触れたものだけバリデーションします。
      </div>

      <form onSubmit={handleSubmit} noValidate>

        {/* 名前 */}
        <div className="form-group">
          <label className="form-label">お名前 <span className="required">*</span></label>
          <input
            type="text" name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="例: 山田 太郎"
            className={`form-input ${showError('name') ? 'error' : ''}`}
          />
          {showError('name') && <p className="error-msg">⚠ {errors.name}</p>}
        </div>

        {/* メール */}
        <div className="form-group">
          <label className="form-label">メールアドレス <span className="required">*</span></label>
          <input
            type="email" name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="例: yamada@example.com"
            className={`form-input ${showError('email') ? 'error' : ''}`}
          />
          {showError('email') && <p className="error-msg">⚠ {errors.email}</p>}
        </div>

        {/* パスワード */}
        <div className="form-group">
          <label className="form-label">パスワード <span className="required">*</span></label>
          <input
            type="password" name="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="8文字以上・大文字1文字以上"
            className={`form-input ${showError('password') ? 'error' : ''}`}
          />
          {showError('password') && <p className="error-msg">⚠ {errors.password}</p>}
        </div>

        {/* パスワード確認 */}
        <div className="form-group">
          <label className="form-label">パスワード（確認） <span className="required">*</span></label>
          <input
            type="password" name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="同じパスワードを再入力"
            className={`form-input ${showError('confirmPassword') ? 'error' : ''}`}
          />
          {showError('confirmPassword') && <p className="error-msg">⚠ {errors.confirmPassword}</p>}
        </div>

        {/* 自己紹介（文字数カウンター付き） */}
        <div className="form-group">
          <label className="form-label">自己紹介（100文字以内）</label>
          <textarea
            name="bio"
            value={values.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="簡単な自己紹介をどうぞ"
            className={`form-textarea ${showError('bio') ? 'error' : ''}`}
          />
          {/* ✅ POINT 5: 文字数カウンター（100文字を超えると赤色に） */}
          <p className={`char-count ${values.bio.length > 100 ? 'warn' : ''}`}>
            {values.bio.length} / 100文字
          </p>
          {showError('bio') && <p className="error-msg">⚠ {errors.bio}</p>}
        </div>

        <div className="btn-row">
          <button
            type="submit"
            className="btn btn-primary"
            style={{ opacity: isValid ? 1 : 0.65 }}
          >
            登録する {isValid ? '✓' : '（入力を確認してください）'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>リセット</button>
        </div>
      </form>

      {submitted && (
        <div className="result-box">
          <h3>✅ 登録完了！</h3>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </>
  )
}
