import React from 'react'
import { CelebrationFeed } from '../components/CelebrationFeed'

export const CelebrationHub = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white">Celebration & Recognition Hub</h3>
        <p className="text-xs text-slate-400 mt-1">Appreciate teammates, view new hires, and check the participation leaderboard.</p>
      </div>

      <CelebrationFeed />
    </div>
  )
}
export default CelebrationHub;
