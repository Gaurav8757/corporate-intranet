import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import seedData from '../data/seedData.json'

export const useIntranetStore = create(
  persist(
    (set, get) => ({
      currentUser: seedData.employees[5], // Defaulting to Gaurav Sen (Employee)
      employees: seedData.employees.map(e => ({ ...e, points: e.points || 0 })),
      announcements: seedData.announcements,
      appreciations: seedData.appreciations.map(a => ({
        ...a,
        reactions: a.reactions || { heart: 0, clap: 0, fire: 0, celebrate: 0 }
      })),
      resources: seedData.resources,
      discussions: seedData.discussions.map(d => ({
        ...d,
        upvotes: d.upvotes || 0,
        acceptedReplyId: d.acceptedReplyId || null,
        replies: d.replies.map((r, idx) => ({ ...r, id: r.id || `rep-${idx}` }))
      })),
      events: seedData.events,
      rsvps: {}, // eventId -> { employeeId: 'going' | 'maybe' | 'declined' }
      newJoineeWelcomes: {}, // employeeId -> [ { authorName, avatar, text, date } ]
      mediaGallery: [
        {
          id: 'media-1',
          url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
          title: 'Q1 Hackathon Final Presentation',
          description: 'Our dev teams showing off the new containerized service deployment flow.',
          likes: 8,
          comments: [
            { id: 'mc-1', authorName: 'Elena Rostova', text: 'Loved the energy here!', date: '2026-05-24' }
          ]
        },
        {
          id: 'media-2',
          url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600',
          title: 'Design Sync Workshop',
          description: 'Brainstorming session for user research and brand styling guidelines.',
          likes: 12,
          comments: []
        },
        {
          id: 'media-3',
          url: 'https://images.unsplash.com/photo-1531535934202-f0d4b99a348b?w=600',
          title: 'Annual Retreat Team Building',
          description: 'Fun outdoor exercises to foster collaboration and break departmental barriers.',
          likes: 19,
          comments: []
        }
      ],
      moderationQueue: [
        {
          id: "mod-1",
          type: "appreciation",
          senderName: "Marcus Chen",
          receiverName: "Sarah Jenkins",
          message: "Sarah, thank you for the wonderful leadership during the APAC negotiations. Really helped keep us focused!",
          date: "2026-05-28"
        }
      ],
      visibilityRules: {
        "Executive": ["Executive", "Engineering", "Product", "Design", "Sales", "HR"],
        "Engineering": ["Engineering", "Product", "Design"],
        "Product": ["Engineering", "Product", "Design"],
        "Design": ["Engineering", "Product", "Design"],
        "Sales": ["Sales", "Product"],
        "HR": ["Executive", "Engineering", "Product", "Design", "Sales", "HR"],
      },

      // Actions
      setCurrentUser: (user) => set({ currentUser: user }),
      
      addAnnouncement: (announcement) => set((state) => ({
        announcements: [
          {
            id: `ann-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            pinned: false,
            ...announcement
          },
          ...state.announcements
        ]
      })),

      addAppreciation: (receiverId, message) => {
        const sender = get().currentUser;
        const newAppr = {
          id: `appr-${Date.now()}`,
          senderId: sender.id,
          receiverId,
          message,
          date: new Date().toISOString().split('T')[0],
          likes: 0,
          reactions: { heart: 0, clap: 0, fire: 0, celebrate: 0 },
          comments: []
        };
        // Add to moderation queue instead if employee, or direct add if admin
        const isAdmin = sender.role.includes("CEO") || sender.role.includes("VP") || sender.role.includes("Director") || sender.role.includes("Lead") || sender.department === "HR";
        if (isAdmin) {
          set((state) => ({
            appreciations: [newAppr, ...state.appreciations]
          }));
          get().awardPoints(sender.id, 15);
        } else {
          set((state) => ({
            moderationQueue: [
              ...state.moderationQueue,
              {
                id: `mod-${Date.now()}`,
                type: "appreciation",
                senderName: sender.name,
                receiverName: state.employees.find(e => e.id === receiverId)?.name || "Colleague",
                message,
                rawPayload: newAppr
              }
            ]
          }));
        }
      },

      likeAppreciation: (id) => set((state) => ({
        appreciations: state.appreciations.map((appr) =>
          appr.id === id ? { ...appr, likes: appr.likes + 1 } : appr
        )
      })),

      reactToAppreciation: (apprId, reactionType) => {
        set((state) => ({
          appreciations: state.appreciations.map((appr) => {
            if (appr.id === apprId) {
              const currentReactions = appr.reactions || { heart: 0, clap: 0, fire: 0, celebrate: 0 };
              return {
                ...appr,
                reactions: {
                  ...currentReactions,
                  [reactionType]: (currentReactions[reactionType] || 0) + 1
                }
              };
            }
            return appr;
          })
        }));
        // Award some points for interaction
        const user = get().currentUser;
        get().awardPoints(user.id, 2);
      },

      commentAppreciation: (apprId, text) => {
        const user = get().currentUser;
        set((state) => ({
          appreciations: state.appreciations.map((appr) => {
            if (appr.id === apprId) {
              return {
                ...appr,
                comments: [
                  ...appr.comments,
                  {
                    id: `c-${Date.now()}`,
                    authorName: user.name,
                    avatar: user.avatar,
                    text,
                    date: new Date().toISOString().split('T')[0]
                  }
                ]
              };
            }
            return appr;
          })
        }));
        get().awardPoints(user.id, 5);
      },

      awardPoints: (empId, amount) => set((state) => ({
        employees: state.employees.map((emp) =>
          emp.id === empId ? { ...emp, points: (emp.points || 0) + amount } : emp
        )
      })),

      deductPoints: (empId, amount) => set((state) => ({
        employees: state.employees.map((emp) =>
          emp.id === empId ? { ...emp, points: Math.max(0, (emp.points || 0) - amount) } : emp
        )
      })),

      addDiscussion: (title, category) => set((state) => ({
        discussions: [
          {
            id: `disc-${Date.now()}`,
            title,
            category,
            authorName: state.currentUser.name,
            repliesCount: 0,
            upvotes: 0,
            acceptedReplyId: null,
            date: new Date().toISOString().split('T')[0],
            replies: []
          },
          ...state.discussions
        ]
      })),

      upvoteDiscussion: (discId) => set((state) => ({
        discussions: state.discussions.map((disc) =>
          disc.id === discId ? { ...disc, upvotes: (disc.upvotes || 0) + 1 } : disc
        )
      })),

      replyToDiscussion: (discId, text) => {
        const user = get().currentUser;
        set((state) => ({
          discussions: state.discussions.map((disc) => {
            if (disc.id === discId) {
              return {
                ...disc,
                repliesCount: disc.repliesCount + 1,
                replies: [
                  ...disc.replies,
                  {
                    id: `rep-${Date.now()}`,
                    authorName: user.name,
                    avatar: user.avatar,
                    text,
                    date: new Date().toISOString().split('T')[0]
                  }
                ]
              };
            }
            return disc;
          })
        }));
        get().awardPoints(user.id, 5);
      },

      acceptSolution: (discId, replyId) => set((state) => ({
        discussions: state.discussions.map((disc) =>
          disc.id === discId ? { ...disc, acceptedReplyId: replyId } : disc
        )
      })),

      toggleEventRsvp: (eventId, status) => {
        const userId = get().currentUser.id;
        set((state) => {
          const currentRsvps = state.rsvps[eventId] || {};
          return {
            rsvps: {
              ...state.rsvps,
              [eventId]: {
                ...currentRsvps,
                [userId]: currentRsvps[userId] === status ? null : status
              }
            }
          };
        });
      },

      addWelcomeMessage: (employeeId, text) => {
        const user = get().currentUser;
        set((state) => {
          const currentList = state.newJoineeWelcomes[employeeId] || [];
          return {
            newJoineeWelcomes: {
              ...state.newJoineeWelcomes,
              [employeeId]: [
                ...currentList,
                {
                  id: `w-${Date.now()}`,
                  authorName: user.name,
                  avatar: user.avatar,
                  text,
                  date: new Date().toISOString().split('T')[0]
                }
              ]
            }
          };
        });
        get().awardPoints(user.id, 5);
      },

      addResource: (res) => set((state) => ({
        resources: [
          {
            id: `res-${Date.now()}`,
            ...res
          },
          ...state.resources
        ]
      })),

      likeMediaItem: (mediaId) => set((state) => ({
        mediaGallery: state.mediaGallery.map((m) =>
          m.id === mediaId ? { ...m, likes: m.likes + 1 } : m
        )
      })),

      commentMediaItem: (mediaId, text) => {
        const user = get().currentUser;
        set((state) => ({
          mediaGallery: state.mediaGallery.map((m) => {
            if (m.id === mediaId) {
              return {
                ...m,
                comments: [
                  ...m.comments,
                  {
                    id: `mc-${Date.now()}`,
                    authorName: user.name,
                    avatar: user.avatar,
                    text,
                    date: new Date().toISOString().split('T')[0]
                  }
                ]
              };
            }
            return m;
          })
        }));
      },

      approveAppreciation: (modId) => {
        const item = get().moderationQueue.find(m => m.id === modId);
        if (item && item.rawPayload) {
          set((state) => ({
            appreciations: [item.rawPayload, ...state.appreciations],
            moderationQueue: state.moderationQueue.filter(m => m.id !== modId)
          }));
          // Add points to sender
          get().awardPoints(item.rawPayload.senderId, 15);
        } else if (item) {
          set((state) => ({
            moderationQueue: state.moderationQueue.filter(m => m.id !== modId)
          }));
        }
      },

      rejectAppreciation: (modId) => set((state) => ({
        moderationQueue: state.moderationQueue.filter(m => m.id !== modId)
      })),

      updateVisibilityRules: (dept, targets) => set((state) => ({
        visibilityRules: {
          ...state.visibilityRules,
          [dept]: targets
        }
      }))
    }),
    {
      name: 'nexus-intranet-storage',
    }
  )
)
