import { useState } from 'react'
import BasicForm from './components/01_BasicForm'
import ValidationForm from './components/02_ValidationForm'
import SelectCheckboxRadio from './components/03_SelectCheckboxRadio'
import DynamicForm from './components/04_DynamicForm'
import ControlledUncontrolled from './components/05_ControlledUncontrolled'

const TABS = [
  { id: 'basic',    label: '① 基本フォーム',           component: BasicForm },
  { id: 'validate', label: '② バリデーション',          component: ValidationForm },
  { id: 'select',   label: '③ セレクト/チェック/ラジオ', component: SelectCheckboxRadio },
  { id: 'dynamic',  label: '④ 動的フォーム',            component: DynamicForm },
  { id: 'ctrl',     label: '⑤ 制御 vs 非制御',          component: ControlledUncontrolled },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('basic')
  const ActiveComponent = TABS.find(t => t.id === activeTab)?.component

  return (
    <div className="app-container">
      <h1 className="app-title">⚛️ React フォーム入力 学習サンプル</h1>
      <p className="app-subtitle">タブを切り替えて、様々なフォームパターンを学習しましょう</p>

      <nav className="tab-nav">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="sample-card">
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  )
}
