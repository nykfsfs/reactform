/**
 * ④ 動的フォーム（フィールドの追加・削除）
 * =========================================================
 * 学習ポイント:
 *   1. 配列 state でフィールドを動的に追加・削除する
 *   2. ユニークID で要素を識別する（array index を key に使わない）
 *   3. map で特定フィールドだけ更新する
 *   4. filter で特定フィールドを削除する
 * =========================================================
 */
import { useState } from 'react'

// ✅ POINT 2: ユニークIDを生成する関数
//   Date.now() + ランダム文字列で重複しないIDを作る
const generateId = () => `member_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

// 新しいメンバーオブジェクトを作る関数
const createMember = () => ({
  id: generateId(),
  name: '',
  role: '',
  email: '',
})

export default function DynamicForm() {
  // ✅ POINT 1: フィールドの配列を state で管理
  const [members, setMembers] = useState([createMember()])
  const [projectName, setProjectName] = useState('')
  const [submitted, setSubmitted] = useState(null)

  // ✅ フィールド追加: スプレッド構文で末尾に追加
  const addMember = () => {
    setMembers(prev => [...prev, createMember()])
  }

  // ✅ フィールド削除: filter で該当IDを除外
  const removeMember = (id) => {
    setMembers(prev => prev.filter(m => m.id !== id))
  }

  // ✅ フィールド更新: map で該当IDのオブジェクトだけ更新
  //   他の要素はそのまま返す（m => m.id === id ? 更新 : そのまま）
  const updateMember = (id, field, value) => {
    setMembers(prev =>
      prev.map(m =>
        m.id === id
          ? { ...m, [field]: value }  // 該当する要素: 指定フィールドを更新
          : m                          // 他の要素: そのまま
      )
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ projectName, members })
  }

  return (
    <>
      <h2 className="sample-title">➕ 動的フォーム（追加・削除）</h2>
      <p className="sample-desc">
        「メンバーを追加」でフィールドを増やせるフォームです。
        配列 state を <code>map・filter・スプレッド</code> で操作します。
      </p>

      <div className="hint-box">
        <strong>💡 ポイント: key には必ずユニークIDを使う！</strong>
        <code>key={'{index}'}</code> はNG。削除した時に意図しない要素が更新されます。
        <code>key={'{member.id}'}</code> のようにユニークIDを使いましょう。
      </div>

      <form onSubmit={handleSubmit}>

        {/* プロジェクト名 */}
        <div className="form-group">
          <label className="form-label">プロジェクト名</label>
          <input
            type="text"
            value={projectName}
            onChange={e => setProjectName(e.target.value)}
            placeholder="例: 新規Webシステム開発"
            className="form-input"
          />
        </div>

        {/* メンバーリスト */}
        <div className="form-group">
          <label className="form-label">
            メンバー（現在: {members.length}人）
          </label>

          {members.map((member, index) => (
            // ✅ key には member.id（ユニークID）を使う
            <div key={member.id} className="dynamic-row">

              <div className="form-group">
                <label className="form-label">#{index + 1} 氏名</label>
                <input
                  type="text"
                  value={member.name}
                  onChange={e => updateMember(member.id, 'name', e.target.value)}
                  placeholder="例: 佐藤 花子"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">役割</label>
                <select
                  value={member.role}
                  onChange={e => updateMember(member.id, 'role', e.target.value)}
                  className="form-select"
                >
                  <option value="">選択...</option>
                  <option value="PM">PM</option>
                  <option value="dev">エンジニア</option>
                  <option value="designer">デザイナー</option>
                  <option value="qa">QA</option>
                  <option value="other">その他</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">メールアドレス</label>
                <input
                  type="email"
                  value={member.email}
                  onChange={e => updateMember(member.id, 'email', e.target.value)}
                  placeholder="email@example.com"
                  className="form-input"
                />
              </div>

              {/* 削除ボタン（メンバーが1人以上いる時のみ表示） */}
              {members.length > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', paddingTop: '24px' }}>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeMember(member.id)}
                    title="このメンバーを削除"
                  >
                    ✕ 削除
                  </button>
                </div>
              )}
            </div>
          ))}

          {/* メンバー追加ボタン */}
          <button
            type="button"
            className="btn btn-add"
            onClick={addMember}
          >
            ＋ メンバーを追加する
          </button>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">送信する</button>
          <button
            type="button" className="btn btn-secondary"
            onClick={() => { setMembers([createMember()]); setProjectName(''); setSubmitted(null) }}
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
