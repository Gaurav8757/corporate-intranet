import React, { useState } from 'react'
import { Heart, MessageSquare, Send, Award, PartyPopper, Flame, Sparkles, Smile, ShoppingBag, HelpCircle } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Badge } from './ui/Badge'
import { Carousel } from './ui/Carousel'

export const CelebrationFeed = () => {
  const { 
    employees, 
    appreciations, 
    addAppreciation, 
    likeAppreciation, 
    reactToAppreciation,
    commentAppreciation, 
    currentUser,
    newJoineeWelcomes,
    addWelcomeMessage,
    deductPoints
  } = useIntranetStore()
  
  const [receiverId, setReceiverId] = useState(employees[0]?.id || '')
  const [message, setMessage] = useState('')
  const [commentsState, setCommentsState] = useState({})
  
  // Welcome Note state per new joinee
  const [welcomeNotes, setWelcomeNotes] = useState({})
  
  // Perks Shop state
  const [showPerksShop, setShowPerksShop] = useState(false)

  const handlePost = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    addAppreciation(receiverId, message)
    setMessage('')
    alert("Post submitted! Note: standard employee kudos route through Admin moderation queue.")
  }

  const handleComment = (apprId) => {
    const text = commentsState[apprId]
    if (!text || !text.trim()) return
    commentAppreciation(apprId, text)
    setCommentsState({ ...commentsState, [apprId]: '' })
  }

  const handleWelcomeSubmit = (employeeId) => {
    const text = welcomeNotes[employeeId]
    if (!text || !text.trim()) return
    addWelcomeMessage(employeeId, text)
    setWelcomeNotes({ ...welcomeNotes, [employeeId]: '' })
  }

  // Redeem point simulation
  const handleRedeemPerk = (perkName, cost) => {
    if ((currentUser.points || 0) < cost) {
      alert(`Insufficient points! You need ${cost} points (Current: ${currentUser.points || 0} pts)`)
      return
    }
    deductPoints(currentUser.id, cost)
    alert(`Success! Redeemed: "${perkName}". Check your email for delivery instructions.`)
  }

  // Get new joinees (joined recently, e.g. 2023 or later)
  const newJoinees = employees.filter(e => new Date(e.joinDate) >= new Date('2023-01-01'))

  // Leaderboard sorting
  const leaderboard = [...employees].sort((a, b) => b.points - a.points)

  const perks = [
    { name: '1-on-1 Coffee with CEO', cost: 150, description: 'Sit down for an informal coffee sync and pitch your initiatives.' },
    { name: 'Premium Branded Hoodie', cost: 250, description: 'Get a premium quality corporate developer hoodie.' },
    { name: 'Friday Afternoon Off', cost: 400, description: 'Earn an early log off token for any upcoming Friday.' },
    { name: 'Learning Allowance Credit', cost: 500, description: '$100 extra credit towards online learning content/certifications.' }
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Feed & Post Appreciation */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Post Box */}
        <Card className="border border-brand-500/20 shadow-md bg-slate-900/40">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <PartyPopper className="w-5 h-5 text-brand-400" /> Share Appreciation Kudos
          </h3>
          <form onSubmit={handlePost} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-400">Recipients</label>
              <select
                value={receiverId}
                onChange={(e) => setReceiverId(e.target.value)}
                className="w-full px-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 text-xs cursor-pointer"
              >
                {employees.filter(e => e.id !== currentUser.id).map((e) => (
                  <option key={e.id} value={e.id} style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>
                    {e.name} ({e.role})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-400">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Give a shoutout to your colleague's great work!"
                className="w-full px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 h-20 resize-none text-xs"
              />
            </div>
            <div className="flex justify-between items-center">
              <p className="text-[10px] text-slate-500">
                {currentUser.role.includes("CEO") || currentUser.role.includes("VP") || currentUser.role.includes("Lead") || currentUser.department === "HR"
                  ? "Post will publish instantly (Lead Access)"
                  : "Post will route to Admin queue for moderation"}
              </p>
              <Button type="submit" variant="primary" size="sm">
                Post Kudos
              </Button>
            </div>
          </form>
        </Card>

        {/* Feed List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            ✨ Peer Recognition Feed
          </h3>
          {appreciations.length === 0 ? (
            <p className="text-slate-450 text-xs">No kudos points posted yet.</p>
          ) : (
            appreciations.map((appr) => {
              const sender = employees.find(e => e.id === appr.senderId)
              const receiver = employees.find(e => e.id === appr.receiverId)
              if (!sender || !receiver) return null
              const reactions = appr.reactions || { heart: 0, clap: 0, fire: 0, celebrate: 0 }

              return (
                <Card key={appr.id} className="border border-slate-800 bg-slate-900/10">
                  <div className="flex gap-4">
                    <img src={sender.avatar} alt={sender.name} className="w-12 h-12 rounded-full object-cover border border-slate-700" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-semibold text-white text-sm">{sender.name}</span>
                        <span className="text-[10px] text-slate-500">{appr.date}</span>
                      </div>
                      <p className="text-[10px] text-slate-450">{sender.role} &bull; {sender.department}</p>
                      
                      {/* Recognition Target */}
                      <div className="bg-slate-950/40 border border-slate-850 p-3.5 rounded-lg my-2.5">
                        <span className="text-[9px] font-bold text-brand-400 uppercase tracking-wider block mb-1">To: {receiver.name} ({receiver.role})</span>
                        <p className="text-slate-200 text-xs leading-relaxed">{appr.message}</p>
                      </div>

                      {/* Reactions & Engagement Row */}
                      <div className="flex flex-wrap items-center gap-2.5 mt-3 pt-3 border-t border-slate-850">
                        <button
                          onClick={() => reactToAppreciation(appr.id, 'heart')}
                          className="flex items-center gap-1 py-1 px-2 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 text-[10px]"
                        >
                          ❤️ {reactions.heart || 0}
                        </button>
                        <button
                          onClick={() => reactToAppreciation(appr.id, 'clap')}
                          className="flex items-center gap-1 py-1 px-2 rounded-full bg-brand-500/10 hover:bg-brand-500/20 text-brand-400 border border-brand-500/10 text-[10px]"
                        >
                          👏 {reactions.clap || 0}
                        </button>
                        <button
                          onClick={() => reactToAppreciation(appr.id, 'fire')}
                          className="flex items-center gap-1 py-1 px-2 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/10 text-[10px]"
                        >
                          🔥 {reactions.fire || 0}
                        </button>
                        <button
                          onClick={() => reactToAppreciation(appr.id, 'celebrate')}
                          className="flex items-center gap-1 py-1 px-2 rounded-full bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/10 text-[10px]"
                        >
                          🎉 {reactions.celebrate || 0}
                        </button>
                      </div>

                      {/* Comments section */}
                      <div className="mt-3.5 space-y-2 pl-2.5 border-l border-slate-800">
                        {appr.comments?.map((comment) => (
                          <div key={comment.id} className="flex gap-2 text-[11px] bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                            <img src={comment.avatar} alt={comment.authorName} className="w-5 h-5 rounded-full object-cover shrink-0" />
                            <div>
                              <div className="font-semibold text-slate-300">{comment.authorName} <span className="font-normal text-[9px] text-slate-500 ml-1">{comment.date}</span></div>
                              <p className="text-slate-400 mt-0.5 leading-snug">{comment.text}</p>
                            </div>
                          </div>
                        ))}
                        {/* New Comment Input */}
                        <div className="flex gap-2 mt-2">
                          <input
                            type="text"
                            value={commentsState[appr.id] || ''}
                            onChange={(e) => setCommentsState({ ...commentsState, [appr.id]: e.target.value })}
                            placeholder="Add a comment..."
                            className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-brand-500"
                            onKeyDown={(e) => e.key === 'Enter' && handleComment(appr.id)}
                          />
                          <button
                            onClick={() => handleComment(appr.id)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-brand-400"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>
      </div>

      {/* Gamification & Side Panels */}
      <div className="space-y-6">
        
        {/* User Balance & Perks Shop Toggle */}
        <Card className="border border-brand-500/30 bg-gradient-to-tr from-brand-950/20 to-slate-900">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Your Balance</span>
              <h4 className="text-xl font-bold text-yellow-400">{currentUser.points || 0} Points</h4>
            </div>
            <button
              onClick={() => setShowPerksShop(!showPerksShop)}
              className="px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <ShoppingBag className="w-4 h-4" /> {showPerksShop ? 'Hide Shop' : 'Perks Shop'}
            </button>
          </div>

          {/* Perks Shop Panel */}
          {showPerksShop && (
            <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
              <span className="text-xs font-bold text-white block mb-1">Redeem Corporate Perks</span>
              {perks.map((p, idx) => (
                <div key={idx} className="p-2.5 bg-slate-900 border border-slate-850 rounded-lg space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-xs text-white">{p.name}</span>
                    <button
                      onClick={() => handleRedeemPerk(p.name, p.cost)}
                      className="px-2 py-0.5 bg-yellow-400/10 hover:bg-yellow-450 hover:text-slate-950 text-yellow-400 border border-yellow-400/20 rounded text-[9px] font-bold transition-all shrink-0"
                    >
                      {p.cost} pts
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-450 leading-normal">{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Joinee Welcome Carousel */}
        <Card className="border border-purple-500/10 bg-slate-900/20">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            👋 Welcome New Joinees
          </h3>
          <Carousel
            items={newJoinees}
            renderItem={(item) => {
              const welcomes = newJoineeWelcomes[item.id] || []
              return (
                <div className="text-center p-3 space-y-3">
                  <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-purple-500" />
                  <div>
                    <h4 className="font-bold text-white text-sm">{item.name}</h4>
                    <p className="text-[10px] text-brand-400 font-semibold">{item.role}</p>
                    <p className="text-[9px] text-slate-500">Joined {item.joinDate}</p>
                  </div>
                  <p className="text-xs text-slate-350 italic">"{item.bio}"</p>
                  
                  {/* Notes Feed */}
                  <div className="pt-2 border-t border-slate-850 text-left space-y-2">
                    <span className="text-[9px] font-semibold uppercase text-slate-500 block">Welcome Reel ({welcomes.length})</span>
                    {welcomes.map((w) => (
                      <div key={w.id} className="text-[10px] p-1.5 bg-slate-950/40 rounded border border-slate-900">
                        <span className="font-bold text-slate-300">{w.authorName}:</span> {w.text}
                      </div>
                    ))}
                    
                    {/* Welcome Input */}
                    <div className="flex gap-1.5 mt-1.5">
                      <input
                        type="text"
                        value={welcomeNotes[item.id] || ''}
                        onChange={(e) => setWelcomeNotes({ ...welcomeNotes, [item.id]: e.target.value })}
                        placeholder="Say hello!"
                        className="flex-1 px-2 py-1 bg-slate-950 border border-slate-850 rounded text-[11px] text-slate-200 focus:outline-none focus:border-brand-500"
                        onKeyDown={(e) => e.key === 'Enter' && handleWelcomeSubmit(item.id)}
                      />
                      <button
                        onClick={() => handleWelcomeSubmit(item.id)}
                        className="p-1 bg-brand-600 hover:bg-brand-500 text-white rounded"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            }}
          />
        </Card>

        {/* Gamification / Points Leaderboard */}
        <Card className="border border-amber-500/10 bg-slate-900/20">
          <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" /> Organization Leaderboard
          </h3>
          <div className="space-y-2">
            {leaderboard.map((emp, index) => (
              <div key={emp.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40 border border-slate-900/60">
                <div className="flex items-center gap-2.5">
                  <span className={`w-4 text-center font-extrabold text-xs ${index === 0 ? 'text-yellow-500' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-amber-600' : 'text-slate-600'}`}>
                    {index + 1}
                  </span>
                  <img src={emp.avatar} alt={emp.name} className="w-7 h-7 rounded-full object-cover shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-[11px] text-slate-200 truncate">{emp.name}</h4>
                    <p className="text-[9px] text-slate-500">{emp.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-xs text-yellow-400">{emp.points || 0} pts</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  )
}
export default CelebrationFeed;
