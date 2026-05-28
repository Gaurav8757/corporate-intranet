import React, { useState } from 'react'
import { Megaphone, Calendar, TrendingUp, Award, Presentation, Sparkles, ChevronRight, Play, CheckCircle2, AlertCircle, Sparkle, Trophy, Users, Heart } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Dialog } from '../components/ui/Dialog'

export const Dashboard = () => {
  const { announcements, events, rsvps, toggleEventRsvp } = useIntranetStore()
  const [selectedAnn, setSelectedAnn] = useState(null)
  
  // Leadership vision index state
  const [visionIndex, setVisionIndex] = useState(0)
  const [playingBrief, setPlayingBrief] = useState(false)

  // Filter categories
  const pinned = announcements.filter(a => a.pinned)
  const regular = announcements.filter(a => !a.pinned)
  const visions = announcements.filter(a => a.category === 'Management Vision' || a.category === 'Leadership Meet')

  // Departments highlight
  const deptProgress = [
    { name: 'Engineering', progress: '94%', milestone: 'Nexus 2.0 Deployment ready', status: 'On Track' },
    { name: 'Product Management', progress: '87%', milestone: 'APAC User Validation completed', status: 'On Track' },
    { name: 'Design', progress: '90%', milestone: 'Dark Mode Design Token finalized', status: 'On Track' },
    { name: 'Marketing & Sales', progress: '100%', milestone: 'Closed partnership with GlobalTech', status: 'Completed' },
  ]

  // Mock milestones timeline
  const milestones = [
    {
      id: 1,
      title: 'GlobalTech Partnership Secured',
      description: 'Closed the multi-year Enterprise Hub integration project.',
      date: 'May 20, 2026',
      impact: 'High Visibility',
      team: ['emp-1', 'emp-3', 'emp-5'],
      category: 'Sales Win'
    },
    {
      id: 2,
      title: 'Search Index latency cut by 60%',
      description: 'Transitioned production clusters to the new rust-based indexing node.',
      date: 'May 15, 2026',
      impact: 'Infrastructure footprint',
      team: ['emp-2', 'emp-4'],
      category: 'Engineering'
    }
  ]

  // Play audio briefing simulation
  const handlePlayBrief = () => {
    setPlayingBrief(true)
    setTimeout(() => {
      setPlayingBrief(false)
      alert("Executive Audio Briefing complete! +10 Engagement Points earned.")
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Top Banner & Leadership Vision Carousel */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-950 via-slate-900 to-indigo-950 border border-brand-500/20 p-8 shadow-2xl transition-all duration-500">
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold" className="animate-pulse"><Sparkles className="w-3 h-3 mr-1" /> Leadership Vision Sync</Badge>
              <Badge variant="secondary">{visions[visionIndex]?.category || 'Corporate Message'}</Badge>
            </div>
            
            <h1 className="text-3xl font-extrabold text-white tracking-tight transition-all duration-300">
              {visions[visionIndex]?.title || 'Nexus: Together We Build'}
            </h1>
            
            <p className="text-slate-300 text-sm leading-relaxed min-h-[50px] italic">
              "{visions[visionIndex]?.summary || 'Our vision remains scaling high performance operations and ensuring customer alignment.'}"
            </p>

            <div className="flex items-center gap-3 pt-2">
              <img 
                src={visionIndex === 0 ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"} 
                alt="Executive" 
                className="w-8 h-8 rounded-full border border-slate-700 object-cover" 
              />
              <div>
                <div className="text-xs font-semibold text-white">&mdash; {visions[visionIndex]?.author || 'Sarah Jenkins, CEO'}</div>
                <div className="text-[10px] text-slate-400">{visions[visionIndex]?.date}</div>
              </div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="flex flex-col justify-between shrink-0 bg-slate-900/60 p-4 rounded-xl border border-slate-800 md:w-64 gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400 block mb-1">Executive Audio Briefing</span>
              <p className="text-xs text-slate-400">Listen to this week's strategy and milestone briefs.</p>
            </div>
            
            <button
              onClick={handlePlayBrief}
              disabled={playingBrief}
              className={`w-full py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-xs font-bold text-white transition-all shadow-md ${
                playingBrief 
                  ? 'bg-emerald-600 animate-pulse cursor-wait' 
                  : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 hover:scale-[1.02]'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              {playingBrief ? 'Synthesizing Brief...' : 'Listen to Brief (3 min)'}
            </button>

            {visions.length > 1 && (
              <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                <span className="text-[10px] text-slate-500">More updates ({visions.length})</span>
                <div className="flex gap-1.5">
                  {visions.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setVisionIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${idx === visionIndex ? 'bg-brand-500 w-5' : 'bg-slate-700 hover:bg-slate-500'}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-500/10 to-transparent pointer-events-none hidden md:block" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Announcements Grid */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-brand-400" /> Key Announcements & Updates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pinned.map((ann) => (
                <Card key={ann.id} className="border-l-4 border-l-yellow-500 hover:border-yellow-500/60 bg-slate-900/40 hover:bg-slate-900/60 flex flex-col justify-between transition-all">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="gold">Pinned</Badge>
                      <span className="text-[10px] text-slate-400">{ann.date}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm mb-1.5 leading-snug">{ann.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-2">{ann.summary}</p>
                  </div>
                  <button
                    onClick={() => setSelectedAnn(ann)}
                    className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 mt-auto self-start"
                  >
                    Read full message <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Card>
              ))}

              {regular.map((ann) => (
                <Card key={ann.id} className="border-l-4 border-l-brand-500 hover:border-brand-500/60 bg-slate-900/40 hover:bg-slate-900/60 flex flex-col justify-between transition-all">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="primary">{ann.category}</Badge>
                      <span className="text-[10px] text-slate-400">{ann.date}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm mb-1.5 leading-snug">{ann.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-2">{ann.summary}</p>
                  </div>
                  <button
                    onClick={() => setSelectedAnn(ann)}
                    className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 mt-auto self-start"
                  >
                    Read full message <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Card>
              ))}
            </div>
          </div>

          {/* Department Impact Footprints & Project Wins */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Impact Footprints & Project Wins
            </h3>
            <div className="space-y-3">
              {milestones.map((m) => (
                <Card key={m.id} className="border border-slate-800 bg-slate-900/20 hover:border-slate-700/80 transition-all p-5">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="gold" className="text-[10px]">{m.category}</Badge>
                      <span className="text-[10px] text-slate-500">{m.date}</span>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {m.impact}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-200 text-base mb-1.5">{m.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{m.description}</p>
                  
                  {/* Celebrated Team Members */}
                  <div className="flex justify-between items-center pt-3 border-t border-slate-850">
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Celebrated Contributors
                    </span>
                    <div className="flex -space-x-2">
                      {m.team.map((empId, idx) => (
                        <div key={idx} className="group relative">
                          <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden cursor-help">
                            <img src={`https://images.unsplash.com/photo-${empId === 'emp-1' ? '1494790108377-be9c29b29330' : empId === 'emp-2' ? '1507003211169-0a1dd7228f2d' : empId === 'emp-3' ? '1573496359142-b8d87734a5a2' : empId === 'emp-4' ? '1500648767791-00dcc994a43e' : '1534528741775-53994a69daeb'}?w=150`} alt="Contributor" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Calendar & Monthly Outcomes */}
        <div className="space-y-6">
          
          {/* Engagement Calendar */}
          <Card className="border border-slate-800 bg-slate-900/30">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" /> Engagement Calendar
            </h3>
            
            <div className="space-y-4">
              {events.map((ev) => {
                const eventRsvps = rsvps[ev.id] || {};
                const counts = Object.values(eventRsvps).reduce(
                  (acc, cur) => {
                    if (cur) acc[cur] = (acc[cur] || 0) + 1;
                    return acc;
                  },
                  { going: 0, maybe: 0, declined: 0 }
                );

                return (
                  <div key={ev.id} className="p-4 bg-slate-900/50 border border-slate-850 rounded-xl space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-500/10 text-brand-400 text-[10px] font-extrabold px-2.5 py-1.5 rounded-lg text-center shrink-0 min-w-[55px] border border-brand-500/20">
                        {new Date(ev.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-xs text-white leading-snug truncate">{ev.title}</h4>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{ev.time}</span>
                        <Badge variant="secondary" className="px-1 text-[8px] py-0 mt-1">{ev.type}</Badge>
                      </div>
                    </div>

                    {/* Interactive RSVP Action */}
                    <div className="pt-2.5 border-t border-slate-850 flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>Going: <strong className="text-emerald-400">{counts.going}</strong></span>
                        <span>Maybe: <strong className="text-yellow-400">{counts.maybe}</strong></span>
                      </div>
                      
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => toggleEventRsvp(ev.id, 'going')}
                          className="flex-1 py-1 px-2 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[9px] font-semibold transition-all"
                        >
                          Going
                        </button>
                        <button
                          onClick={() => toggleEventRsvp(ev.id, 'maybe')}
                          className="flex-1 py-1 px-2 rounded bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/20 text-[9px] font-semibold transition-all"
                        >
                          Maybe
                        </button>
                        <button
                          onClick={() => toggleEventRsvp(ev.id, 'declined')}
                          className="flex-1 py-1 px-2 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-[9px] font-semibold transition-all"
                        >
                          No
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Departmental Progress Highlights */}
          <Card className="border border-slate-800 bg-slate-900/30">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" /> Dept Milestones & Health
            </h3>
            <div className="space-y-4">
              {deptProgress.map((dept, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-300">{dept.name}</span>
                    <Badge variant={dept.status === 'Completed' ? 'success' : 'primary'} className="text-[8px]">{dept.status}</Badge>
                  </div>
                  <span className="text-[10px] text-slate-400 block">{dept.milestone}</span>
                  <div className="pt-1.5">
                    <div className="flex justify-between text-[9px] text-slate-500 mb-0.5">
                      <span>Q2 Completion</span>
                      <span>{dept.progress}</span>
                    </div>
                    <div className="w-full bg-slate-850 h-1 rounded-full overflow-hidden">
                      <div className="bg-brand-500 h-full rounded-full transition-all duration-500" style={{ width: dept.progress }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>

      {/* Details Dialog */}
      <Dialog isOpen={!!selectedAnn} onClose={() => setSelectedAnn(null)} title={selectedAnn?.title}>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 mb-2">
            <Badge variant="primary">{selectedAnn?.category}</Badge>
            <span className="text-xs text-slate-400">Date: {selectedAnn?.date}</span>
            <span className="text-xs text-slate-400">By: {selectedAnn?.author}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selectedAnn?.content}</p>
        </div>
      </Dialog>
    </div>
  )
}
export default Dashboard;
