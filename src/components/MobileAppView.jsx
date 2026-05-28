import React, { useState } from 'react'
import { LayoutDashboard, Megaphone, HeartHandshake, Users, Phone, Mail, Award, Calendar, Send, Heart, Flame } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Carousel } from './ui/Carousel'
import { Badge } from './ui/Badge'

export const MobileAppView = () => {
  const { announcements, appreciations, employees, currentUser, rsvps, toggleEventRsvp, reactToAppreciation, addWelcomeMessage, newJoineeWelcomes } = useIntranetStore()
  const [mobileTab, setMobileTab] = useState('dashboard') // dashboard, announcements, feed, directory, events
  const [search, setSearch] = useState('')
  
  // Custom states for mobile mock inputs
  const [welcomeInputs, setWelcomeInputs] = useState({})
  const [kudosReceiver, setKudosReceiver] = useState(employees[0]?.id || '')
  const [kudosMessage, setKudosMessage] = useState('')

  // Joinees for mobile carousel
  const joinees = employees.filter(e => new Date(e.joinDate) >= new Date('2023-01-01'))

  const handleMobileKudosSubmit = (e) => {
    e.preventDefault()
    if (!kudosMessage.trim()) return
    useIntranetStore.getState().addAppreciation(kudosReceiver, kudosMessage)
    setKudosMessage('')
    alert("Mobile Kudos Submitted!")
  }

  const handleMobileWelcome = (joineeId) => {
    const text = welcomeInputs[joineeId]
    if (!text || !text.trim()) return
    addWelcomeMessage(joineeId, text)
    setWelcomeInputs({ ...welcomeInputs, [joineeId]: '' })
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-4">
      <div className="text-center max-w-md mb-2">
        <h4 className="text-lg font-bold text-white">Interactive Mobile Companion Emulator</h4>
        <p className="text-xs text-slate-400">Experience the lightweight companion APK layout used by field and deskless employees.</p>
      </div>

      {/* Device Wrapper */}
      <div className="relative w-[340px] h-[680px] bg-slate-950 border-[10px] border-slate-800 rounded-[40px] shadow-2xl overflow-hidden flex flex-col justify-between">
        
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-850 rounded-b-2xl z-20 flex justify-center items-center">
          <div className="w-12 h-1.5 bg-slate-900 rounded-full" />
        </div>

        {/* Screen Header */}
        <div className="pt-8 pb-3 px-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center shrink-0 z-10">
          <span className="text-[11px] font-bold text-slate-350">Nexus Mobile APK</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[9px] text-slate-400">Live</span>
          </div>
        </div>

        {/* Screen Content Scroll Area */}
        <div className="flex-1 overflow-y-auto bg-slate-950 px-3 py-4 space-y-4">
          
          {mobileTab === 'dashboard' && (
            <div className="space-y-4">
              {/* Profile Bar */}
              <div className="flex items-center gap-2.5 p-2 bg-slate-900/60 rounded-xl border border-slate-850">
                <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover" />
                <div className="min-w-0">
                  <span className="block text-[9px] text-slate-500">Welcome,</span>
                  <span className="block text-xs font-bold text-white truncate">{currentUser.name}</span>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-3 gap-1.5">
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-center cursor-pointer" onClick={() => setMobileTab('announcements')}>
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">Alerts</span>
                  <span className="text-xs font-bold text-brand-400">{announcements.length}</span>
                </div>
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-center cursor-pointer" onClick={() => setMobileTab('feed')}>
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">Kudos</span>
                  <span className="text-xs font-bold text-pink-400">{appreciations.length}</span>
                </div>
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-center cursor-pointer" onClick={() => setMobileTab('events')}>
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">Events</span>
                  <span className="text-xs font-bold text-indigo-400">Sync</span>
                </div>
              </div>

              {/* Mobile Joinees Carousel */}
              <div className="bg-slate-900/40 border border-slate-850 p-2.5 rounded-xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2">👋 Welcome New Joiners</span>
                <Carousel
                  items={joinees}
                  renderItem={(item) => {
                    const welcomes = newJoineeWelcomes[item.id] || []
                    return (
                      <div className="text-center p-1.5">
                        <img src={item.avatar} alt={item.name} className="w-11 h-11 rounded-full mx-auto object-cover border-2 border-brand-500" />
                        <h5 className="font-bold text-white text-[11px] mt-1 truncate">{item.name}</h5>
                        <p className="text-[9px] text-brand-400 font-semibold truncate mb-2">{item.role}</p>
                        
                        {/* Short reel */}
                        <div className="text-left space-y-1 bg-slate-950 p-1.5 rounded text-[9px]">
                          {welcomes.map((w, idx) => (
                            <div key={idx} className="truncate"><span className="font-semibold text-slate-350">{w.authorName}:</span> {w.text}</div>
                          ))}
                          <div className="flex gap-1 mt-1">
                            <input
                              type="text"
                              value={welcomeInputs[item.id] || ''}
                              onChange={(e) => setWelcomeInputs({ ...welcomeInputs, [item.id]: e.target.value })}
                              placeholder="Greet..."
                              className="flex-1 px-1 bg-slate-900 text-[9px] border border-slate-800 rounded text-slate-200"
                            />
                            <button onClick={() => handleMobileWelcome(item.id)} className="p-0.5 bg-brand-600 rounded text-white">
                              <Send className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  }}
                />
              </div>
            </div>
          )}

          {mobileTab === 'announcements' && (
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Company Board</span>
              {announcements.map((ann) => (
                <div key={ann.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <div className="flex justify-between items-center">
                    <Badge variant={ann.pinned ? "gold" : "primary"} className="text-[7px] py-0 px-1">{ann.pinned ? "Pinned" : ann.category}</Badge>
                    <span className="text-[8px] text-slate-500">{ann.date}</span>
                  </div>
                  <h5 className="font-bold text-xs text-white leading-snug">{ann.title}</h5>
                  <p className="text-[9px] text-slate-400 leading-normal">{ann.summary}</p>
                </div>
              ))}
            </div>
          )}

          {mobileTab === 'feed' && (
            <div className="space-y-4">
              {/* Quick Post Kudos */}
              <form onSubmit={handleMobileKudosSubmit} className="p-3 bg-slate-900/80 border border-slate-850 rounded-xl space-y-2">
                <span className="text-[9px] font-bold text-white uppercase block">Send Quick Kudos</span>
                <select
                  value={kudosReceiver}
                  onChange={(e) => setKudosReceiver(e.target.value)}
                  className="w-full bg-slate-950 text-[10px] text-slate-350 p-1.5 rounded border border-slate-800"
                >
                  {employees.filter(e => e.id !== currentUser.id).map(e => (
                    <option key={e.id} value={e.id}>{e.name}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={kudosMessage}
                  onChange={(e) => setKudosMessage(e.target.value)}
                  placeholder="Appreciate work..."
                  className="w-full bg-slate-950 text-[10px] text-slate-200 p-1.5 rounded border border-slate-800 focus:outline-none"
                />
                <button type="submit" className="w-full py-1 bg-pink-600 text-white rounded font-bold text-[10px]">
                  Post Kudos
                </button>
              </form>

              {/* Feed lists */}
              <div className="space-y-2.5">
                {appreciations.map((appr) => {
                  const sender = employees.find(e => e.id === appr.senderId)
                  const receiver = employees.find(e => e.id === appr.receiverId)
                  if (!sender || !receiver) return null
                  const reactions = appr.reactions || { heart: 0, clap: 0, fire: 0, celebrate: 0 }

                  return (
                    <div key={appr.id} className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-[8px] text-slate-500">
                        <span>By: {sender.name}</span>
                        <span>{appr.date}</span>
                      </div>
                      <div className="bg-slate-950/40 p-2 rounded-lg text-[10px] border border-slate-900">
                        <span className="font-bold text-brand-400 block mb-0.5">To: {receiver.name}</span>
                        <p className="text-slate-300 leading-normal">"{appr.message}"</p>
                      </div>
                      
                      {/* Interactive reactions on mobile */}
                      <div className="flex gap-1.5">
                        <button onClick={() => reactToAppreciation(appr.id, 'heart')} className="px-1.5 py-0.5 bg-rose-500/10 text-rose-400 rounded text-[9px] border border-rose-500/20">
                          ❤️ {reactions.heart || 0}
                        </button>
                        <button onClick={() => reactToAppreciation(appr.id, 'clap')} className="px-1.5 py-0.5 bg-brand-500/10 text-brand-400 rounded text-[9px] border border-brand-500/20">
                          👏 {reactions.clap || 0}
                        </button>
                        <button onClick={() => reactToAppreciation(appr.id, 'fire')} className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 rounded text-[9px] border border-amber-500/20">
                          🔥 {reactions.fire || 0}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {mobileTab === 'directory' && (
            <div className="space-y-3">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search teammates..."
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none"
              />
              <div className="space-y-2">
                {employees
                  .filter(e => e.name.toLowerCase().includes(search.toLowerCase()))
                  .map((emp) => (
                    <div key={emp.id} className="p-2 bg-slate-900 border border-slate-850 rounded-xl flex items-center gap-3">
                      <img src={emp.avatar} alt={emp.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-bold text-white truncate">{emp.name}</span>
                        <span className="block text-[9px] text-brand-400 truncate">{emp.role}</span>
                        <span className="block text-[8px] text-slate-500">{emp.department}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {mobileTab === 'events' && (
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Events RSVP Sync</span>
              {useIntranetStore.getState().events.map((ev) => {
                const eventRsvps = rsvps[ev.id] || {}
                const activeStatus = eventRsvps[currentUser.id]
                return (
                  <div key={ev.id} className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-2 text-[11px]">
                    <div className="font-bold text-white leading-tight">{ev.title}</div>
                    <div className="text-[9px] text-slate-400">{ev.date} &bull; {ev.time}</div>
                    
                    <div className="flex gap-1.5 pt-1">
                      {['going', 'maybe', 'declined'].map((status) => (
                        <button
                          key={status}
                          onClick={() => toggleEventRsvp(ev.id, status)}
                          className={`flex-1 py-1 rounded text-[8px] font-bold capitalize transition-all border ${
                            activeStatus === status 
                              ? 'bg-brand-600 border-brand-500 text-white' 
                              : 'bg-slate-950 border-slate-800 text-slate-400'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Screen Bottom Navigation Bar */}
        <div className="h-14 bg-slate-900 border-t border-slate-850 px-2 flex justify-between items-center shrink-0 z-10 pb-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dash' },
            { id: 'announcements', icon: Megaphone, label: 'Alerts' },
            { id: 'feed', icon: HeartHandshake, label: 'Kudos' },
            { id: 'directory', icon: Users, label: 'People' },
            { id: 'events', icon: Calendar, label: 'Events' }
          ].map((nav) => {
            const Icon = nav.icon
            const isSelected = mobileTab === nav.id
            return (
              <button
                key={nav.id}
                onClick={() => setMobileTab(nav.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-center transition-colors ${
                  isSelected ? 'text-brand-500' : 'text-slate-500 hover:text-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[8px] font-bold">{nav.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
export default MobileAppView;
