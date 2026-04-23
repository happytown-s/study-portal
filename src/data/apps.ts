export interface StudyApp {
  id: string
  name: string
  description: string
  url: string
  github: string
  questions: number
  category: 'it' | 'accounting' | 'language'
  icon: string
  accent: string
}

export const apps: StudyApp[] = [
  // IT Certifications
  { id: 'ai-passport', name: 'AIパスポート', description: 'AIパスポート試験対策 - AIの基礎知識', url: 'https://ai-passport-study.vercel.app', github: '', questions: 500, category: 'it', icon: '\u{1F916}', accent: '#e74c3c' },
  { id: 'fe-exam', name: '基本情報技術者', description: '基本情報技術者試験対策', url: 'https://fe-exam-study.vercel.app', github: '', questions: 800, category: 'it', icon: '\u{1F4BB}', accent: '#3498db' },
  { id: 'ap-exam', name: '応用情報技術者', description: '応用情報技術者試験対策', url: 'https://ap-exam-study.vercel.app', github: '', questions: 700, category: 'it', icon: '\u{1F5A5}', accent: '#2ecc71' },
  { id: 'pm-exam', name: 'PM', description: 'プロジェクトマネージャ試験対策', url: 'https://pm-exam-study.vercel.app', github: '', questions: 600, category: 'it', icon: '\u{1F4CB}', accent: '#e67e22' },
  { id: 'nw-exam', name: 'NW', description: 'ネットワークスペシャリスト試験対策', url: 'https://nw-exam-study.vercel.app', github: '', questions: 550, category: 'it', icon: '\u{1F310}', accent: '#9b59b6' },
  { id: 'db-exam', name: 'DB', description: 'データベーススペシャリスト試験対策', url: 'https://db-exam-study.vercel.app', github: '', questions: 550, category: 'it', icon: '\u{1F5C4}', accent: '#1abc9c' },
  { id: 'sc-exam', name: 'SC', description: 'セキュリティスペシャリスト試験対策', url: 'https://sc-exam-study.vercel.app', github: '', questions: 500, category: 'it', icon: '\u{1F6E1}', accent: '#e74c3c' },
  { id: 'au-exam', name: 'AU', description: 'システム監査技術者試験対策', url: 'https://au-exam-study.vercel.app', github: '', questions: 400, category: 'it', icon: '\u{1F50D}', accent: '#3498db' },
  { id: 'se-exam', name: 'SE', description: 'エンベデッドシステムスペシャリスト対策', url: 'https://se-exam-study.vercel.app', github: '', questions: 450, category: 'it', icon: '\u{2699}', accent: '#2ecc71' },

  // Accounting
  { id: 'boki3', name: '簿記3級', description: '日商簿記3級試験対策', url: 'https://boki3-study.vercel.app', github: '', questions: 800, category: 'accounting', icon: '\u{1F4B0}', accent: '#f1c40f' },
  { id: 'boki2', name: '簿記2級', description: '日商簿記2級試験対策', url: 'https://boki2-study.vercel.app', github: '', questions: 700, category: 'accounting', icon: '\u{1F4B3}', accent: '#f39c12' },

  // Languages
  { id: 'english', name: '英語', description: 'TOEIC/英検対策 - English Study', url: 'https://english-study.vercel.app', github: '', questions: 500, category: 'language', icon: '\u{1F1EC}\u{1F1E7}', accent: '#e74c3c' },
  { id: 'spanish', name: 'スペイン語', description: 'スペイン語学習 - Spanish Study', url: 'https://spanish-study.vercel.app', github: '', questions: 400, category: 'language', icon: '\u{1F1EA}\u{1F1F8}', accent: '#e67e22' },
  { id: 'jlpt', name: 'JLPT', description: '日本語能力試験対策', url: 'https://jlpt-study.vercel.app', github: '', questions: 450, category: 'language', icon: '\u{1F1EF}\u{1F1F5}', accent: '#9b59b6' },
]

export const categoryLabels: Record<string, string> = {
  all: '\u3059\u3079\u3066',
  it: 'IT\u8cc7\u683c',
  accounting: '\u7c3f\u8a18',
  language: '\u8a00\u8a9e',
}

export const totalQuestions = apps.reduce((sum, app) => sum + app.questions, 0)
