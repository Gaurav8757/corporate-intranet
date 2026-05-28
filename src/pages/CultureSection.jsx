import React, { useState } from 'react'
import { Sparkles, MessageSquare, Heart, PartyPopper } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'

export const CultureSection = () => {
  const [likes, setLikes] = useState({ 1: 12, 2: 9 })

  const handleLike = (id) => {
    setLikes({ ...likes, [id]: likes[id] + 1 })
  }

  const stories = [
    {
      id: 1,
      author: 'Sarah Jenkins',
      role: 'CEO',
      title: 'Our Shift to Async-First Workflows',
      excerpt: 'How our engineering and product teams reduced sync meetings by 30% while increasing development velocity.',
      content: 'Earlier this year, we realized teams were spending too much time in alignment meetings. By documenting requirements early in RFCs and shifting to asynchronous updates, we unlocked significant focused code-time.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      tag: 'Leadership Insights'
    },
    {
      id: 2,
      author: 'Marcus Chen',
      role: 'VP of Tech',
      title: 'Nexus Hackathon 2026 Wrap Up',
      excerpt: 'Reviewing the amazing submissions, projects, and the winning AI-driven search indexing prototype.',
      content: 'Last week we held our annual Nexus Hackathon. 14 teams competed. The winning project, "SearchBuddy", reduces document indexing and fetch times down to sub-10ms using vector indexes.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      tag: 'Team Update'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white">Engagement & Culture</h3>
        <p className="text-xs text-slate-400 mt-1">Read employee experiences, team blogs, and stories highlighting our workplace culture.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Culture Stories Feed */}
        <div className="lg:col-span-2 space-y-6">
          {stories.map((story) => (
            <Card key={story.id} className="border border-slate-800">
              <div className="flex items-start gap-4">
                <img src={story.avatar} alt={story.author} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">{story.author} &bull; <span className="text-slate-400 font-normal">{story.role}</span></span>
                    <Badge variant="primary">{story.tag}</Badge>
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mt-3 mb-2">{story.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{story.content}</p>

                  <div className="flex items-center gap-4 pt-3 border-t border-slate-850">
                    <button
                      onClick={() => handleLike(story.id)}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" /> {likes[story.id]} Likes
                    </button>
                    <span className="flex items-center gap-1.5 text-xs text-slate-400">
                      <MessageSquare className="w-4 h-4" /> Share Feedback
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Culture highlights sidebar */}
        <div className="space-y-6">
          <Card className="border border-indigo-500/10">
            <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" /> Cultural Highlights
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-800/40 rounded-lg border border-slate-800">
                <span className="font-semibold text-white block">Diversity & Inclusion Group</span>
                <p className="text-slate-400 mt-1">Bi-weekly discussions on accessibility and building open-source web ecosystems.</p>
              </div>
              <div className="p-3 bg-slate-800/40 rounded-lg border border-slate-800">
                <span className="font-semibold text-white block">Mentorship Program</span>
                <p className="text-slate-400 mt-1">Sign ups for the Summer 2026 Mentorship circle are open until June 1st.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
export default CultureSection;
