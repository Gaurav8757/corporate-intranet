import React, { useState } from 'react'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Directory } from './pages/Directory'
import { CelebrationHub } from './pages/CelebrationHub'
import { KnowledgeHub } from './pages/KnowledgeHub'
import { CultureSection } from './pages/CultureSection'
import { AdminCenter } from './pages/AdminCenter'
import { MobileAppView } from './components/MobileAppView'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'directory' && <Directory />}
      {activeTab === 'celebration' && <CelebrationHub />}
      {activeTab === 'knowledge' && <KnowledgeHub />}
      {activeTab === 'culture' && <CultureSection />}
      {activeTab === 'admin' && <AdminCenter />}
      {activeTab === 'mobile' && <MobileAppView />}
    </Layout>
  )
}
