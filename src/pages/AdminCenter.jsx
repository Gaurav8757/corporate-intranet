import React, { useState } from 'react'
import { ShieldCheck, Check, X, Megaphone, Settings, BarChart2, FilePlus, Users } from 'lucide-react'
import { useIntranetStore } from '../store/useIntranetStore'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Input, Textarea } from '../components/ui/Input'

export const AdminCenter = () => {
  const { 
    currentUser, 
    moderationQueue, 
    approveAppreciation, 
    rejectAppreciation, 
    addAnnouncement, 
    visibilityRules, 
    updateVisibilityRules,
    employees,
    appreciations,
    announcements,
    addResource,
    resources
  } = useIntranetStore()

  // New Announcement form state
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Management Vision')
  const [summary, setSummary] = useState('')
  const [content, setContent] = useState('')

  // Edit visibility rule state
  const [targetDept, setTargetDept] = useState('Engineering')
  const [selectedTargets, setSelectedTargets] = useState(visibilityRules['Engineering'] || [])

  // Add Resource state
  const [resTitle, setResTitle] = useState('')
  const [resCategory, setResCategory] = useState('Handbook')
  const [resFormat, setResFormat] = useState('PDF')
  const [resSize, setResSize] = useState('1.5 MB')

  // Live visibility tester state
  const [testDept, setTestDept] = useState('Engineering')

  // Admin access validation
  const isAdmin = currentUser.role.includes("CEO") || currentUser.role.includes("HR") || currentUser.role.includes("VP") || currentUser.role.includes("Director")

  const handlePostAnnouncement = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    addAnnouncement({
      title,
      category,
      summary,
      content,
      author: currentUser.name
    })
    setTitle('')
    setSummary('')
    setContent('')
    alert("Announcement published successfully!")
  }

  const handleAddResource = (e) => {
    e.preventDefault()
    if (!resTitle.trim()) return
    addResource({
      title: resTitle,
      category: resCategory,
      url: '#',
      size: resSize,
      format: resFormat
    })
    setResTitle('')
    alert("New Policy/Document published to Knowledge Hub!")
  }

  const handleToggleRule = (dept) => {
    let updated
    if (selectedTargets.includes(dept)) {
      updated = selectedTargets.filter(d => d !== dept)
    } else {
      updated = [...selectedTargets, dept]
    }
    setSelectedTargets(updated)
    updateVisibilityRules(targetDept, updated)
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400 mb-4">
          <X className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white">Access Denied</h3>
        <p className="text-sm text-slate-400 mt-2 max-w-md">
          You must be logged in as an Administrator (CEO, VP, Director, or HR) to view and manage command center settings. Use the session switcher in the sidebar to change roles.
        </p>
      </div>
    )
  }

  // Simulator helper: get employees visible to testDept
  const testDeptRules = visibilityRules[testDept] || [testDept]
  const isTestDeptSpecial = testDept === 'Executive' || testDept === 'HR'
  const visibleToTestDept = employees.filter(e => {
    if (isTestDeptSpecial) return true
    return testDeptRules.includes(e.department)
  })

  return (
    <div className="space-y-6">
      {/* Dashboard Insights */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-slate-800 p-4 bg-slate-900/20">
          <span className="text-xs font-semibold text-slate-400 block">Total Employees</span>
          <span className="text-2xl font-bold text-white mt-1 block">{employees.length}</span>
        </Card>
        <Card className="border border-slate-800 p-4 bg-slate-900/20">
          <span className="text-xs font-semibold text-slate-400 block">Appreciations Posted</span>
          <span className="text-2xl font-bold text-emerald-400 mt-1 block">{appreciations.length}</span>
        </Card>
        <Card className="border border-slate-800 p-4 bg-slate-900/20">
          <span className="text-xs font-semibold text-slate-400 block">Announcements Active</span>
          <span className="text-2xl font-bold text-brand-400 mt-1 block">{announcements.length}</span>
        </Card>
        <Card className="border border-slate-800 p-4 bg-slate-900/20">
          <span className="text-xs font-semibold text-slate-400 block">Documents Published</span>
          <span className="text-2xl font-bold text-purple-400 mt-1 block">{resources.length}</span>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Moderation Queue */}
          <Card className="border border-slate-800 bg-slate-900/20">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Peer Appreciation Moderation
            </h3>
            {moderationQueue.length === 0 ? (
              <p className="text-slate-400 text-xs py-4 text-center">Moderation queue is clean. No pending posts.</p>
            ) : (
              <div className="space-y-3">
                {moderationQueue.map((item) => (
                  <div key={item.id} className="p-4 bg-slate-950/60 border border-slate-850 rounded-lg flex justify-between items-start gap-4">
                    <div>
                      <div className="flex gap-2">
                        <Badge variant="warning">{item.type}</Badge>
                        <span className="text-[10px] text-slate-400">Sender: {item.senderName} &bull; Target: {item.receiverName}</span>
                      </div>
                      <p className="text-xs text-slate-350 mt-2 italic">"{item.message}"</p>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => approveAppreciation(item.id)}
                        className="p-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-all"
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => rejectAppreciation(item.id)}
                        className="p-1.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white rounded-lg transition-all"
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Visibility Rules Settings */}
          <Card className="border border-slate-800 bg-slate-900/20">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-400" /> Multi-Tenant Department Isolation Rules
            </h3>
            <p className="text-xs text-slate-450 mb-4">Define profile discovery permissions in the directory. Executive/HR always bypass these boundaries.</p>
            
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Select Department</label>
                <select
                  value={targetDept}
                  onChange={(e) => {
                    setTargetDept(e.target.value)
                    setSelectedTargets(visibilityRules[e.target.value] || [])
                  }}
                  className="w-full px-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 text-xs cursor-pointer"
                >
                  {Object.keys(visibilityRules).map((dept) => (
                    <option key={dept} value={dept} style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Can View Profiles In:</span>
              <div className="flex flex-wrap gap-2">
                {['Executive', 'Engineering', 'Product', 'Design', 'Sales', 'HR'].map((dept) => {
                  const isSelected = selectedTargets.includes(dept)
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => handleToggleRule(dept)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        isSelected 
                          ? 'bg-brand-600 border-brand-500 text-white' 
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      {dept}
                    </button>
                  )
                })}
              </div>
            </div>
          </Card>

          {/* Visibility Testing Simulator */}
          <Card className="border border-slate-800 bg-slate-900/20">
            <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" /> Multi-Tenant Boundary Tester
            </h3>
            <p className="text-xs text-slate-450 mb-3">Simulate what a specific department member will see in their Colleague Directory view.</p>
            
            <div className="flex gap-4 items-center">
              <select
                value={testDept}
                onChange={(e) => setTestDept(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 text-xs cursor-pointer"
              >
                {['Executive', 'Engineering', 'Product', 'Design', 'Sales', 'HR'].map((dept) => (
                  <option key={dept} value={dept} style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>{dept}</option>
                ))}
              </select>
              <div className="text-xs text-slate-350">
                Visible colleagues: <strong className="text-white">{visibleToTestDept.length}</strong> / {employees.length} total.
              </div>
            </div>
          </Card>
        </div>

        {/* Right Forms Column */}
        <div className="space-y-6">
          {/* Post Announcement */}
          <Card className="border border-slate-800 bg-slate-900/20">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-brand-400" /> Post New Announcement
            </h3>
            <form onSubmit={handlePostAnnouncement} className="space-y-4">
              <Input
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Q3 Roadmap Review Outcomes"
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 text-xs cursor-pointer"
                >
                  <option value="Management Vision" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Management Vision</option>
                  <option value="Leadership Meet" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Leadership Meet</option>
                  <option value="Company Announcement" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Company Announcement</option>
                  <option value="Business Update" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Business Update</option>
                  <option value="Project Wins" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Project Wins</option>
                </select>
              </div>
              <Input
                label="Summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="e.g. Landmark $4.5M partnership deals and system uptime updates."
              />
              <Textarea
                label="Full Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Detailed description..."
              />
              <Button type="submit" variant="primary" className="w-full text-xs">
                Publish Announcement
              </Button>
            </form>
          </Card>

          {/* Add Policy Document */}
          <Card className="border border-slate-800 bg-slate-900/20">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <FilePlus className="w-5 h-5 text-purple-400" /> Publish Reference Document
            </h3>
            <form onSubmit={handleAddResource} className="space-y-4">
              <Input
                label="Document Title"
                value={resTitle}
                onChange={(e) => setResTitle(e.target.value)}
                placeholder="e.g. FY 2026 Medical Insurance Benefits"
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-semibold">Category</label>
                <select
                  value={resCategory}
                  onChange={(e) => setResCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-brand-500 text-xs cursor-pointer"
                >
                  <option value="Handbook" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Handbook</option>
                  <option value="Policies" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Policies</option>
                  <option value="Design Guidelines" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Design Guidelines</option>
                  <option value="Other" style={{ backgroundColor: '#0f172a', color: '#f8fafc' }}>Other</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  label="Format"
                  value={resFormat}
                  onChange={(e) => setResFormat(e.target.value)}
                  placeholder="e.g. PDF"
                />
                <Input
                  label="Size"
                  value={resSize}
                  onChange={(e) => setResSize(e.target.value)}
                  placeholder="e.g. 2.4 MB"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full text-xs bg-purple-650 border-purple-650 hover:bg-purple-600">
                Publish Document
              </Button>
            </form>
          </Card>
        </div>

      </div>
    </div>
  )
}
export default AdminCenter;
