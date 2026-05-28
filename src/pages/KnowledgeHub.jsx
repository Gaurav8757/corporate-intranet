import React, { useState } from 'react'
import { FileText, Download, Image as ImageIcon, Video, HelpCircle, MessageSquare, Plus, ThumbsUp, CheckCircle, Flame, Heart, Send } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Input, Textarea } from '../components/ui/Input'
import { Dialog } from '../components/ui/Dialog'

export const KnowledgeHub = () => {
  const { 
    resources, 
    discussions, 
    addDiscussion, 
    replyToDiscussion, 
    upvoteDiscussion, 
    acceptSolution,
    mediaGallery,
    likeMediaItem,
    commentMediaItem,
    currentUser
  } = useIntranetStore()
  
  const [activeTab, setActiveTab] = useState('resources') // resources, media, discussions
  
  // Discussion Dialogs
  const [newDiscOpen, setNewDiscOpen] = useState(false)
  const [discTitle, setDiscTitle] = useState('')
  const [discCategory, setDiscCategory] = useState('Technical')
  
  const [selectedDisc, setSelectedDisc] = useState(null)
  const [replyText, setReplyText] = useState('')
  
  // Media Lightbox states
  const [lightboxItem, setLightboxItem] = useState(null)
  const [mediaCommentText, setMediaCommentText] = useState('')

  const handleCreateDiscussion = (e) => {
    e.preventDefault()
    if (!discTitle.trim()) return
    addDiscussion(discTitle, discCategory)
    setDiscTitle('')
    setNewDiscOpen(false)
  }

  const handlePostReply = (e) => {
    e.preventDefault()
    if (!replyText.trim() || !selectedDisc) return
    replyToDiscussion(selectedDisc.id, replyText)
    // Refresh local selected discussion state from store
    const updated = useIntranetStore.getState().discussions.find(d => d.id === selectedDisc.id)
    setSelectedDisc(updated)
    setReplyText('')
  }

  const handleMarkAsSolution = (replyId) => {
    if (!selectedDisc) return
    acceptSolution(selectedDisc.id, replyId)
    const updated = useIntranetStore.getState().discussions.find(d => d.id === selectedDisc.id)
    setSelectedDisc(updated)
  }

  const handleAddMediaComment = (e) => {
    e.preventDefault()
    if (!mediaCommentText.trim() || !lightboxItem) return
    commentMediaItem(lightboxItem.id, mediaCommentText)
    // Refresh lightbox item details from store
    const updated = useIntranetStore.getState().mediaGallery.find(m => m.id === lightboxItem.id)
    setLightboxItem(updated)
    setMediaCommentText('')
  }

  return (
    <div className="space-y-6">
      {/* Header and Sub Navigation */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">Knowledge & Resource Hub</h3>
          <p className="text-xs text-slate-400 mt-1">Access central documents, handbooks, media galleries, and ask community questions.</p>
        </div>

        <div className="flex bg-slate-800/80 p-1 rounded-lg border border-slate-700">
          <button
            onClick={() => setActiveTab('resources')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${activeTab === 'resources' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Resources & Policies
          </button>
          <button
            onClick={() => setActiveTab('media')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${activeTab === 'media' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Media Gallery
          </button>
          <button
            onClick={() => setActiveTab('discussions')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${activeTab === 'discussions' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Discussions / Q&A
          </button>
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res) => (
            <Card key={res.id} className="border border-slate-800 flex flex-col justify-between bg-slate-900/10">
              <div>
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400 mb-4 border border-brand-500/10">
                  <FileText className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-200 text-sm mb-1 leading-snug">{res.title}</h4>
                <p className="text-xs text-slate-450 mb-3">{res.category}</p>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="text-[9px]">{res.format}</Badge>
                  <span className="text-[10px] text-slate-500">{res.size}</span>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-850">
                <a href={res.url} className="w-full flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg transition-colors">
                  <Download className="w-4 h-4" /> Download Resource
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'media' && (
        <div className="space-y-6">
          {/* Image and Video Gallery Grid */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-base flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-brand-400" /> Event Gallery Highlights
            </h4>
            <p className="text-xs text-slate-400">Click any image to open the interactive lightbox, likes, and employee comment threads.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mediaGallery.map((m) => (
                <div 
                  key={m.id} 
                  className="group cursor-pointer bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden hover:border-brand-500/40 transition-all shadow-md"
                  onClick={() => setLightboxItem(m)}
                >
                  <div className="aspect-video relative overflow-hidden bg-slate-950">
                    <img src={m.url} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="p-4 space-y-1">
                    <h5 className="font-bold text-white text-sm truncate">{m.title}</h5>
                    <p className="text-xs text-slate-400 line-clamp-1">{m.description}</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2">
                      <span>❤️ {m.likes} Likes</span>
                      <span>💬 {m.comments?.length || 0} Comments</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'discussions' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="font-bold text-white text-base flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-purple-400" /> Ask the Community Forum
            </h4>
            <Button variant="primary" size="sm" onClick={() => setNewDiscOpen(true)} className="flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Start Discussion
            </Button>
          </div>

          <div className="space-y-3">
            {discussions.map((disc) => (
              <Card 
                key={disc.id} 
                className="border border-slate-850 hover:border-slate-700 flex items-center justify-between p-4 cursor-pointer transition-all bg-slate-900/10" 
                onClick={() => setSelectedDisc(disc)}
              >
                <div className="flex gap-4 items-center">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 border border-purple-500/10">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-200 text-sm leading-snug flex items-center gap-2">
                      {disc.title}
                      {disc.acceptedReplyId && (
                        <Badge variant="success" className="text-[8px] py-0 px-1">Solved</Badge>
                      )}
                    </h5>
                    <span className="text-[10px] text-slate-500 block mt-0.5">By {disc.authorName} &bull; {disc.date} &bull; <Badge variant="secondary" className="text-[8px] px-1 py-0">{disc.category}</Badge></span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 shrink-0 text-right">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      upvoteDiscussion(disc.id)
                    }}
                    className="flex items-center gap-1 text-[10px] bg-slate-800/80 hover:bg-slate-700 text-slate-300 py-1 px-2.5 rounded border border-slate-700 transition-all"
                  >
                    <ThumbsUp className="w-3 h-3" /> {disc.upvotes || 0}
                  </button>
                  <span className="text-xs font-bold text-brand-400">{disc.repliesCount} replies</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Start Discussion Dialog */}
      <Dialog isOpen={newDiscOpen} onClose={() => setNewDiscOpen(false)} title="Start a Discussion">
        <form onSubmit={handleCreateDiscussion} className="space-y-4">
          <Input
            label="Question / Topic Title"
            value={discTitle}
            onChange={(e) => setDiscTitle(e.target.value)}
            placeholder="e.g. Tips for design token scaling across Next.js dynamic routes?"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Category</label>
            <select
              value={discCategory}
              onChange={(e) => setDiscCategory(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 text-xs"
            >
              <option value="Technical">Technical</option>
              <option value="General">General</option>
              <option value="Design">Design</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" type="button" onClick={() => setNewDiscOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Publish</Button>
          </div>
        </form>
      </Dialog>

      {/* View Discussion & Replies Dialog */}
      <Dialog isOpen={!!selectedDisc} onClose={() => setSelectedDisc(null)} title={selectedDisc?.title}>
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Posted by {selectedDisc?.authorName} &bull; {selectedDisc?.date}</span>
            <span className="flex items-center gap-1 text-slate-400">
              <ThumbsUp className="w-3.5 h-3.5 text-brand-400" /> {selectedDisc?.upvotes || 0} upvotes
            </span>
          </div>

          <div className="space-y-3 pt-3 border-t border-slate-800">
            <h6 className="font-bold text-xs text-slate-450 uppercase tracking-wider">Replies ({selectedDisc?.replies.length})</h6>
            {selectedDisc?.replies.length === 0 ? (
              <p className="text-xs text-slate-550 italic">No replies yet. Be the first to answer!</p>
            ) : (
              selectedDisc?.replies.map((reply, i) => {
                const isSolution = selectedDisc?.acceptedReplyId === reply.id
                const isAuthor = selectedDisc?.authorName === currentUser.name
                
                return (
                  <div key={reply.id || i} className={`flex gap-3 bg-slate-900/40 p-3 rounded-lg border text-xs justify-between items-start ${isSolution ? 'border-emerald-500/40 bg-emerald-950/5' : 'border-slate-850'}`}>
                    <div className="flex gap-3">
                      <img src={reply.avatar} alt={reply.authorName} className="w-8 h-8 rounded-full object-cover shrink-0" />
                      <div>
                        <div className="font-bold text-slate-200">
                          {reply.authorName} 
                          <span className="font-normal text-[10px] text-slate-500 ml-2">{reply.date}</span>
                        </div>
                        <p className="text-slate-350 mt-1 leading-relaxed">{reply.text}</p>
                        
                        {isSolution && (
                          <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold mt-2">
                            <CheckCircle className="w-3.5 h-3.5" /> Accepted Solution
                          </div>
                        )}
                      </div>
                    </div>

                    {isAuthor && !selectedDisc.acceptedReplyId && (
                      <button
                        onClick={() => handleMarkAsSolution(reply.id)}
                        className="text-[9px] font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded transition-all"
                      >
                        Accept Solution
                      </button>
                    )}
                  </div>
                )
              })
            )}
          </div>

          {/* Post Reply */}
          <form onSubmit={handlePostReply} className="pt-4 border-t border-slate-850 flex gap-2">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
              className="flex-1 px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-brand-500"
            />
            <Button variant="primary" type="submit" size="sm">Reply</Button>
          </form>
        </div>
      </Dialog>

      {/* Lightbox Media Dialog */}
      <Dialog 
        isOpen={!!lightboxItem} 
        onClose={() => {
          setLightboxItem(null)
          setMediaCommentText('')
        }} 
        title={lightboxItem?.title || "Media Viewer"}
      >
        {lightboxItem && (
          <div className="space-y-4">
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-950 border border-slate-850">
              <img src={lightboxItem.url} alt={lightboxItem.title} className="w-full h-full object-contain" />
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-400">{lightboxItem.description}</p>
              </div>
              
              <button
                onClick={() => {
                  likeMediaItem(lightboxItem.id)
                  const updated = useIntranetStore.getState().mediaGallery.find(m => m.id === lightboxItem.id)
                  setLightboxItem(updated)
                }}
                className="flex items-center gap-1 text-xs py-1 px-3 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-all font-semibold"
              >
                <Heart className="w-3.5 h-3.5 fill-rose-400/20" /> Like ({lightboxItem.likes})
              </button>
            </div>

            {/* Media comments reel */}
            <div className="pt-4 border-t border-slate-850 space-y-3">
              <h6 className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Comments ({lightboxItem.comments?.length || 0})</h6>
              
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {lightboxItem.comments?.length === 0 ? (
                  <p className="text-[11px] text-slate-500 italic">No comments on this photo yet.</p>
                ) : (
                  lightboxItem.comments.map((mc) => (
                    <div key={mc.id} className="text-xs p-2 bg-slate-900/60 rounded border border-slate-850">
                      <div className="flex justify-between items-center mb-0.5 text-[10px] text-slate-500">
                        <span className="font-bold text-slate-350">{mc.authorName}</span>
                        <span>{mc.date}</span>
                      </div>
                      <p className="text-slate-300">{mc.text}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add media comment form */}
              <form onSubmit={handleAddMediaComment} className="flex gap-2">
                <input
                  type="text"
                  value={mediaCommentText}
                  onChange={(e) => setMediaCommentText(e.target.value)}
                  placeholder="Write a comment about this photo..."
                  className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-brand-500"
                />
                <button type="submit" className="p-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
export default KnowledgeHub;
