/**
 * ⑤ 制御コンポーネント vs 非制御コンポーネント
 * =========================================================
 * 学習ポイント:
 *   1. 制御コンポーネント: value を state で管理 → React が DOM を制御
 *   2. 非制御コンポーネント: useRef でDOMに直接アクセス → DOM が自己管理
 *   3. 制御は再レンダリングが多いが、リアルタイムバリデーションが可能
 *   4. 非制御は再レンダリングが少ないが、送信時まで値を取得できない
 *   5. useRef のもうひとつの用途：フォーカス制御・DOM操作
 * =========================================================
 */
import { useState, useRef } from 'react'

export default function ControlledUncontrolled() {

  // ===== 制御コンポーネント =====
  // ✅ POINT 1: state で値を管理。入力するたびに再レンダリング発生
  const [controlledValue, setControlledValue] = useState('')
  const [controlledResult, setControlledResult] = useState(null)

  // ===== 非制御コンポーネント =====
  // ✅ POINT 2: useRef でDOM要素への参照を保持。stateは使わない
  const uncontrolledRef  = useRef(null)
  const [uncontrolledResult, setUncontrolledResult] = useState(null)

  // レンダリング回数のカウント（デモ用）
  // useRef の値は変更されても再レンダリングを起こさない
  const renderCount = useRef(0)
  renderCount.current += 1

  const handleControlledSubmit = (e) => {
    e.preventDefault()
    setControlledResult(controlledValue)
  }

  const handleUncontrolledSubmit = (e) => {
    e.preventDefault()
    // ✅ POINT 2: 送信時に ref.current.value で DOM から直接値を取得
    setUncontrolledResult(uncontrolledRef.current.value)
  }

  return (
    <>
      <h2 className="sample-title">🔄 制御 vs 非制御コンポーネント</h2>
      <p className="sample-desc">
        Reactのフォームには2つのアプローチがあります。
        どちらを使うべきかを比較しながら学びましょう。
      </p>

      {/* レンダリング回数表示（デモ用） */}
      <div style={{
        background: '#fef3c7', border: '1px solid #fcd34d', borderRadius: '8px',
        padding: '10px 16px', marginBottom: '18px', fontSize: '0.85rem', color: '#92400e'
      }}>
        🔁 このコンポーネントのレンダリング回数: <strong>{renderCount.current}</strong> 回
        <br />
        <small>左の青い入力欄（制御）に文字を打つと増え、右のオレンジ（非制御）では増えません</small>
      </div>

      <div className="compare-grid">

        {/* ===== 制御コンポーネント ===== */}
        <div className="compare-box controlled">
          <h3>🟦 制御コンポーネント</h3>
          <p style={{ fontSize: '0.82rem', color: '#2c5282', marginBottom: '12px', lineHeight: '1.6' }}>
            <code>value={'{state}'}</code> + <code>onChange</code> で React が値を管理。
            入力のたびに state が更新 → 再レンダリングが発生します。
          </p>

          <form onSubmit={handleControlledSubmit}>
            <div className="form-group">
              <label className="form-label">入力値</label>
              {/* state から読み取る */}
              {/* state を更新 */}
              <input
                type="text"
                value={controlledValue}
                onChange={e => setControlledValue(e.target.value)}
                placeholder="文字を入力してみよう"
                className="form-input"
              />
              {/* ✅ リアルタイムで値を確認できる！ */}
              <small style={{ color: '#2b6cb0', fontSize: '0.8rem' }}>
                現在の state: "<strong>{controlledValue}</strong>" ({controlledValue.length}文字)
              </small>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              取得する
            </button>
          </form>

          {controlledResult !== null && (
            <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '8px', fontSize: '0.85rem' }}>
              結果: <strong>"{controlledResult}"</strong>
            </div>
          )}

          <div style={{ marginTop: '14px', fontSize: '0.8rem', color: '#2c5282', lineHeight: '1.7' }}>
            <strong>✅ メリット</strong><br />
            ・リアルタイムバリデーション可能<br />
            ・送信前にデータを加工できる<br />
            ・外部から値をリセットできる<br />
            ・Reactの推奨パターン
          </div>
        </div>

        {/* ===== 非制御コンポーネント ===== */}
        <div className="compare-box uncontrolled">
          <h3>🟧 非制御コンポーネント</h3>
          <p style={{ fontSize: '0.82rem', color: '#7b341e', marginBottom: '12px', lineHeight: '1.6' }}>
            <code>useRef</code> でDOM要素を参照。
            入力しても state は更新されず、再レンダリングが発生しません。
          </p>

          <form onSubmit={handleUncontrolledSubmit}>
            <div className="form-group">
              <label className="form-label">入力値</label>
              {/* DOM要素への参照 */}
              {/* 初期値は defaultValue（value ではない！）*/}
              <input
                type="text"
                ref={uncontrolledRef}
                defaultValue=""
                placeholder="文字を入力してみよう"
                className="form-input"
              />
              <small style={{ color: '#c05621', fontSize: '0.8rem' }}>
                ※ 入力中の値はリアルタイムで取得できません
              </small>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', background: '#c05621' }}>
              DOM から取得する
            </button>
          </form>

          {uncontrolledResult !== null && (
            <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '8px', fontSize: '0.85rem' }}>
              結果: <strong>"{uncontrolledResult}"</strong>
            </div>
          )}

          <div style={{ marginTop: '14px', fontSize: '0.8rem', color: '#7b341e', lineHeight: '1.7' }}>
            <strong>✅ メリット</strong><br />
            ・再レンダリングが少ない<br />
            ・非React既存コードとの連携<br />
            ・ファイル入力などの特殊input<br />
            <br />
            <strong>⚠ デメリット</strong><br />
            ・リアルタイムバリデーション困難<br />
            ・Reactの哲学とずれる
          </div>
        </div>
      </div>

      {/* ===== useRef の追加デモ: フォーカス制御 ===== */}
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#4a5568', marginBottom: '10px' }}>
          📌 useRef の活用例: プログラムからフォーカスを制御する
        </h3>
        <FocusDemo />
      </div>

      {/* まとめ表 */}
      <div style={{ marginTop: '20px', overflowX: 'auto' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#4a5568', marginBottom: '10px' }}>
          📊 使い分けのまとめ
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ background: '#edf2f7' }}>
              <th style={thStyle}>項目</th>
              <th style={{ ...thStyle, color: '#2b6cb0' }}>制御コンポーネント</th>
              <th style={{ ...thStyle, color: '#c05621' }}>非制御コンポーネント</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['値の管理', 'state', 'ref / DOM'],
              ['リアルタイム取得', '✅ できる', '❌ できない'],
              ['リアルタイムバリデーション', '✅ 容易', '❌ 困難'],
              ['再レンダリング', '入力ごとに発生', '発生しない'],
              ['フォームリセット', '✅ state を初期化するだけ', '⚠ DOM を直接操作'],
              ['おすすめシーン', '一般的なフォーム全般', '大量入力・パフォーマンス重視'],
            ].map(([item, ctrl, unctrl], i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f7fafc' }}>
                <td style={tdStyle}><strong>{item}</strong></td>
                <td style={{ ...tdStyle, color: '#2b6cb0' }}>{ctrl}</td>
                <td style={{ ...tdStyle, color: '#c05621' }}>{unctrl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

// テーブルスタイル
const thStyle = { padding: '10px 14px', textAlign: 'left', fontWeight: '700', border: '1px solid #e2e8f0' }
const tdStyle = { padding: '9px 14px', border: '1px solid #e2e8f0', lineHeight: '1.5' }

// フォーカス制御のデモコンポーネント
function FocusDemo() {
  const inputRef = useRef(null)

  const focusInput = () => {
    // ✅ ref.current.focus() で任意のタイミングでフォーカスを当てられる
    inputRef.current?.focus()
  }

  const clearAndFocus = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  return (
    <div className="ref-demo-value">
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '180px' }}>
          <label className="form-label">テキスト入力</label>
          <input
            ref={inputRef}
            type="text"
            placeholder="ボタンを押すとフォーカスされます"
            className="form-input"
          />
        </div>
        <button type="button" className="btn btn-secondary" onClick={focusInput}>
          🎯 フォーカス
        </button>
        <button type="button" className="btn btn-secondary" onClick={clearAndFocus}>
          🗑 クリア＆フォーカス
        </button>
      </div>
      <small style={{ color: '#718096', fontSize: '0.8rem', display: 'block', marginTop: '8px' }}>
        ✅ useRef を使うとボタンクリックで任意のフィールドへフォーカスを当てられます
      </small>
    </div>
  )
}
