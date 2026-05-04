/**
 * ③ セレクト・チェックボックス・ラジオボタン
 * =========================================================
 * 学習ポイント:
 *   1. <select> の値管理（文字列）
 *   2. チェックボックス（複数選択）→ 配列で管理
 *   3. ラジオボタン（単一選択）→ 文字列で管理
 *   4. ファイル入力（e.target.files を使う）
 *   5. checked プロパティ と value プロパティの違い
 * =========================================================
 */
import { useState } from 'react'

// 選択肢データを定数で定義（コンポーネント外に置くと再レンダリングで再生成されない）
const PREFECTURES = [
  '北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県',
  '茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県',
  '新潟県','富山県','石川県','福井県','山梨県','長野県',
  '岐阜県','静岡県','愛知県','三重県',
  '滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県',
  '鳥取県','島根県','岡山県','広島県','山口県',
  '徳島県','香川県','愛媛県','高知県',
  '福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県',
]

const HOBBIES = [
  { value: 'reading',  label: '📚 読書' },
  { value: 'sports',   label: '⚽ スポーツ' },
  { value: 'cooking',  label: '🍳 料理' },
  { value: 'travel',   label: '✈️ 旅行' },
  { value: 'gaming',   label: '🎮 ゲーム' },
  { value: 'music',    label: '🎵 音楽' },
]

const GENDERS = [
  { value: 'male',   label: '男性' },
  { value: 'female', label: '女性' },
  { value: 'other',  label: 'その他' },
  { value: 'none',   label: '回答しない' },
]

const INITIAL_STATE = {
  prefecture: '',
  hobbies: [],    // ✅ チェックボックス（複数選択）は配列で管理
  gender: '',     // ✅ ラジオ・セレクト（単一選択）は文字列で管理
  fileName: '',
}

export default function SelectCheckboxRadio() {
  const [formData, setFormData] = useState(INITIAL_STATE)
  const [submitted, setSubmitted] = useState(null)

  // ✅ POINT 1: セレクトの onChange
  const handleSelect = (e) => {
    setFormData(prev => ({ ...prev, prefecture: e.target.value }))
  }

  // ✅ POINT 2: チェックボックスの onChange
  //   checked=true  → 配列に value を追加
  //   checked=false → 配列から value を除去（filter を使う）
  const handleCheckbox = (e) => {
    const { value, checked } = e.target
    setFormData(prev => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]              // 追加
        : prev.hobbies.filter(h => h !== value) // 除去
    }))
  }

  // ✅ POINT 3: ラジオボタンの onChange（通常のテキストと同じ）
  const handleRadio = (e) => {
    setFormData(prev => ({ ...prev, gender: e.target.value }))
  }

  // ✅ POINT 4: ファイル入力は e.target.value ではなく e.target.files を使う
  const handleFile = (e) => {
    const file = e.target.files[0]
    setFormData(prev => ({ ...prev, fileName: file ? file.name : '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(formData)
  }

  return (
    <>
      <h2 className="sample-title">🎛️ セレクト・チェックボックス・ラジオ</h2>
      <p className="sample-desc">
        テキスト以外のフォーム要素の扱い方を学びます。
        チェックボックスは <code>配列</code>、ラジオ・セレクトは <code>文字列</code>、
        ファイルは <code>e.target.files</code> で管理します。
      </p>

      <div className="hint-box">
        <strong>💡 ポイント: checked vs value</strong>
        チェックボックスは <code>e.target.checked</code>（boolean）で「オン/オフ」を判定し、
        <code>e.target.value</code>（string）で「どのチェックボックスか」を識別します。
      </div>

      <form onSubmit={handleSubmit}>

        {/* ── セレクトボックス ── */}
        <div className="form-group">
          <label className="form-label">都道府県</label>
          <select
            value={formData.prefecture}
            onChange={handleSelect}
            className="form-select"
          >
            <option value="">-- 選択してください --</option>
            {PREFECTURES.map(pref => (
              <option key={pref} value={pref}>{pref}</option>
            ))}
          </select>
          <small style={{ color: '#718096', fontSize: '0.8rem' }}>
            選択中: <strong>{formData.prefecture || '未選択'}</strong>
          </small>
        </div>

        {/* ── チェックボックス（複数選択） ── */}
        <div className="form-group">
          <label className="form-label">趣味（複数選択可）</label>
          <div className="checkbox-group">
            {HOBBIES.map(hobby => (
              <label key={hobby.value} className="checkbox-label">
                <input
                  type="checkbox"
                  value={hobby.value}
                  // ✅ 配列に含まれているか確認して checked を設定
                  checked={formData.hobbies.includes(hobby.value)}
                  onChange={handleCheckbox}
                />
                {hobby.label}
              </label>
            ))}
          </div>
          <small style={{ color: '#718096', fontSize: '0.8rem', marginTop: '6px', display: 'block' }}>
            選択中: <strong>{formData.hobbies.length > 0 ? formData.hobbies.join('、') : '未選択'}</strong>
          </small>
        </div>

        {/* ── ラジオボタン（単一選択） ── */}
        <div className="form-group">
          <label className="form-label">性別</label>
          <div className="radio-group">
            {GENDERS.map(g => (
              <label key={g.value} className="radio-label">
                {/* ✅ 同じ name でグループ化（必須！） */}
                <input
                  type="radio"
                  name="gender"
                  value={g.value}
                  checked={formData.gender === g.value}
                  onChange={handleRadio}
                />
                {g.label}
              </label>
            ))}
          </div>
        </div>

        {/* ── ファイル入力 ── */}
        <div className="form-group">
          <label className="form-label">プロフィール画像</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="form-input"
            style={{ padding: '6px' }}
          />
          {formData.fileName && (
            <small style={{ color: '#48bb78', display: 'block', marginTop: '4px' }}>
              📎 選択中: {formData.fileName}
            </small>
          )}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">送信する</button>
          <button
            type="button" className="btn btn-secondary"
            onClick={() => { setFormData(INITIAL_STATE); setSubmitted(null) }}
          >
            リセット
          </button>
        </div>
      </form>

      {submitted && (
        <div className="result-box">
          <h3>✅ 送信されたデータ</h3>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </>
  )
}
