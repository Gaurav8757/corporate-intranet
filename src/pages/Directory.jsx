import React, { useState } from 'react'
import { Search, Mail, EyeOff, ShieldAlert, Award, Calendar, Sparkles, Send } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Dialog } from '../components/ui/Dialog'
import { Button } from '../components/ui/Button'

export const Directory = () => {
  const { employees, currentUser, visibilityRules, appreciations, addAppreciation } = useIntranetStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')
  
  // Selected Profile state
  const [selectedProfile, setSelectedProfile] = useState(null)
  
  // Quick Kudos Form inside profile modal
  const [kudosText, setKudosText] = useState('')

  // Find what departments the current user's department is allowed to see
  const allowedDepts = visibilityRules[currentUser.department] || [currentUser.department]
  const isExecutiveOrHR = currentUser.role.includes("CEO") || currentUser.role.includes("HR") || currentUser.department === 'Executive' || currentUser.department === 'HR'

  // Filter employees based on department isolation rules
  const visibleEmployees = employees.filter((emp) => {
    if (isExecutiveOrHR) return true
    return allowedDepts.includes(emp.department)
  })

  // Filter based on search query and dropdown
  const filteredEmployees = visibleEmployees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          emp.vertical.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesDept = selectedDept === 'All' ? true : emp.department === selectedDept
    return matchesSearch && matchesDept
  })

  const departments = ['All', ...new Set(visibleEmployees.map(e => e.department))]

  // Handle kudos post from modal
  const handleSendKudos = (e) => {
    e.preventDefault()
    if (!kudosText.trim() || !selectedProfile) return
    addAppreciation(selectedProfile.id, kudosText)
    setKudosText('')
    alert("Appreciation posted! It has been routed based on moderation rules.")
  }

  // Get accolades received by selected profile
  const profileAccolades = selectedProfile 
    ? appreciations.filter(a => a.receiverId === selectedProfile.id)
    : []

  return (
    <div className="space-y-6">
      {/* Header and Rules Notification */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">Employee Directory</h3>
          <p className="text-xs text-slate-400 mt-1">Discover colleagues, roles, and verticals across teams.</p>
        </div>
        
        {/* Dynamic rule display */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/40 border border-slate-800 rounded-lg text-xs">
          <ShieldAlert className="w-4 h-4 text-brand-400" />
          <span className="text-slate-300">
            {isExecutiveOrHR 
              ? "All departments visible (Admin/HR access)" 
              : `Department Visibility Rule: Active (${currentUser.department})`}
          </span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, role, vertical..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 min-w-[150px] cursor-pointer"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept} style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Grid of Profile Cards */}
      {filteredEmployees.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400">No matching colleagues found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((emp) => (
            <Card 
              key={emp.id} 
              className="border border-slate-800/80 hover:border-brand-500/40 cursor-pointer flex flex-col justify-between transition-all hover:scale-[1.01]"
              onClick={() => setSelectedProfile(emp)}
            >
              <div>
                <div className="flex items-start gap-4">
                  <img src={emp.avatar} alt={emp.name} className="w-14 h-14 rounded-full object-cover border border-slate-700 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-white text-base truncate">{emp.name}</h4>
                    <p className="text-xs text-brand-400 font-medium truncate">{emp.role}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{emp.department} &bull; {emp.vertical}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mt-4 line-clamp-2 italic">"{emp.bio}"</p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-brand-400 font-semibold hover:text-brand-300">
                  View Profile &rarr;
                </span>
                <div className="flex gap-1">
                  {emp.badges?.slice(0, 2).map((badge, idx) => (
                    <Badge key={idx} variant="gold" className="text-[8px] py-0">{badge}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Employee Profile Detail Modal */}
      <Dialog 
        isOpen={!!selectedProfile} 
        onClose={() => {
          setSelectedProfile(null)
          setKudosText('')
        }} 
        title={`${selectedProfile?.name}'s Profile`}
      >
        {selectedProfile && (
          <div className="space-y-6">
            
            {/* Top overview */}
            <div className="flex items-center gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <img src={selectedProfile.avatar} alt={selectedProfile.name} className="w-20 h-20 rounded-full object-cover border-2 border-brand-500" />
              <div>
                <h4 className="font-bold text-xl text-white">{selectedProfile.name}</h4>
                <p className="text-sm text-brand-400 font-medium">{selectedProfile.role}</p>
                <p className="text-xs text-slate-400 mt-1">{selectedProfile.department} department &bull; {selectedProfile.vertical}</p>
                <p className="text-[10px] text-slate-500">Joined: {selectedProfile.joinDate}</p>
              </div>
            </div>

            {/* Profile body tabs/sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Bio & Badges */}
              <div className="space-y-3">
                <h5 className="font-bold text-sm text-slate-300">About</h5>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/30 p-3 rounded-lg border border-slate-850 italic">
                  "{selectedProfile.bio || 'No bio updated.'}"
                </p>
                
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Acquired Badges & Points</span>
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <Badge variant="gold">{selectedProfile.points || 0} Points</Badge>
                    {selectedProfile.badges?.map((b, i) => (
                      <Badge key={i} variant="primary" className="text-[9px]">{b}</Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a 
                    href={`mailto:${selectedProfile.email}`} 
                    className="inline-flex items-center gap-2 py-2 px-4 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg transition-all"
                  >
                    <Mail className="w-4 h-4" /> Send Direct Email
                  </a>
                </div>
              </div>

              {/* Quick Kudos Form */}
              <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
                <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-400" /> Share Peer Kudos
                </h5>
                <form onSubmit={handleSendKudos} className="space-y-3">
                  <textarea
                    value={kudosText}
                    onChange={(e) => setKudosText(e.target.value)}
                    placeholder={`Write an appreciation note for ${selectedProfile.name}...`}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-brand-500 h-20 resize-none"
                  />
                  <Button type="submit" variant="primary" size="sm" className="w-full flex items-center justify-center gap-1">
                    <Send className="w-3.5 h-3.5" /> Submit Appreciation
                  </Button>
                </form>
              </div>

            </div>

            {/* Profile Footprints/Accolades Feed */}
            <div className="pt-4 border-t border-slate-850">
              <h5 className="font-bold text-sm text-slate-300 mb-3">Received Accolades & Feedback ({profileAccolades.length})</h5>
              {profileAccolades.length === 0 ? (
                <p className="text-xs text-slate-500 italic bg-slate-900/10 p-4 rounded-lg text-center">No public appreciation highlights yet. Be the first to appreciate them!</p>
              ) : (
                <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                  {profileAccolades.map((a) => {
                    const sender = employees.find(e => e.id === a.senderId)
                    return (
                      <div key={a.id} className="p-3 bg-slate-900/50 border border-slate-850 rounded-lg text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-slate-200">From: {sender?.name || 'Colleague'}</span>
                          <span className="text-[9px] text-slate-500">{a.date}</span>
                        </div>
                        <p className="text-slate-400 italic">"{a.message}"</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

          </div>
        )}
      </Dialog>
    </div>
  )
}
export default Directory;
