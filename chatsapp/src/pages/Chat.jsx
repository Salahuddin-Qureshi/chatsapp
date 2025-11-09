import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiFileText,
  FiLogOut,
  FiMessageCircle,
  FiPhoneCall,
  FiPlus,
  FiSearch,
  FiSettings,
  FiUserPlus,
  FiUsers,
} from 'react-icons/fi'
import { io } from 'socket.io-client'
import Navbar from '../components/Navbar'
import { apiRequest, getApiBaseUrl } from '../utils/api'
import { clearSession, getSession, saveSession } from '../utils/session'
import '../App.css'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Vision', to: '/vision' },
  { label: 'Platform', to: '/platform' },
  { label: 'Investors', to: '/investors' },
]

const leftNav = [
  { label: 'Chats', icon: <FiMessageCircle />, active: true },
  { label: 'Members', icon: <FiUsers /> },
  { label: 'Workflows', icon: <FiFileText /> },
  { label: 'Settings', icon: <FiSettings /> },
]

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'conversations', label: 'Conversations' },
  { id: 'automations', label: 'Automations' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'insights', label: 'Insights' },
]

const connectorsPreset = [
  {
    id: 'shopify',
    name: 'Shopify Commerce',
    description: 'Sync order status, refunds, and fulfilment events in real-time.',
    status: 'connected',
    lastSync: '2m ago',
    actions: ['Manage'],
  },
  {
    id: 'zendesk',
    name: 'Zendesk Support',
    description: 'Mirror legacy tickets, roam history, and route escalations effortlessly.',
    status: 'connected',
    lastSync: '5m ago',
    actions: ['View mapping'],
  },
  {
    id: 'salesforce',
    name: 'Salesforce Revenue',
    description: 'Keep opportunities, SLAs, and renewals aligned with every conversation.',
    status: 'pending',
    lastSync: 'Auth needed',
    actions: ['Connect'],
  },
  {
    id: 'slack',
    name: 'Slack Huddles',
    description: 'Push live incidents to the right channels and capture decisions instantly.',
    status: 'connected',
    lastSync: 'Just now',
    actions: ['Configure'],
  },
]

function Chat() {
  const navigate = useNavigate()
  const socketRef = useRef(null)
  const [session, setSession] = useState(() => getSession())
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(() => {
    const workspaces = getSession()?.user?.workspaces || []
    return workspaces[0]?.id ?? null
  })
  const [conversations, setConversations] = useState([])
  const [selectedConversationId, setSelectedConversationId] = useState(null)
  const [messages, setMessages] = useState([])
  const [composer, setComposer] = useState('')
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [loadingConversations, setLoadingConversations] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('overview')

  const baseSocketUrl = useMemo(() => {
    const apiBase = getApiBaseUrl()
    return apiBase.replace(/\/api\/?$/, '')
  }, [])

  const workspaces = useMemo(() => session?.user?.workspaces ?? [], [session])
  const organisation = session?.user?.organisation

  useEffect(() => {
    if (!session?.accessToken) {
      navigate('/login')
    }
  }, [navigate, session])

  const handleLogout = () => {
    clearSession()
    setSession(null)
    navigate('/login')
  }

  const rehydrateProfile = async () => {
    if (!session?.accessToken) return

    try {
      const profileResponse = await apiRequest('/auth/me', {
        method: 'GET',
        token: session.accessToken,
      })
      if (profileResponse?.user) {
        const updatedSession = {
          ...session,
          user: profileResponse.user,
        }
        saveSession(updatedSession)
        setSession(updatedSession)
      }
    } catch (profileError) {
      if (profileError?.status === 401) {
        handleLogout()
      }
    }
  }

  const fetchConversations = async (workspaceId) => {
    if (!session?.accessToken || !workspaceId) return
    setLoadingConversations(true)
    try {
      const data = await apiRequest(`/conversations?workspaceId=${workspaceId}`, {
        method: 'GET',
        token: session.accessToken,
      })
      setConversations(data.conversations || [])
      if (!selectedConversationId && data.conversations?.length) {
        setSelectedConversationId(data.conversations[0].id)
      }
    } catch (requestError) {
      if (requestError?.status === 401) {
        handleLogout()
        return
      }
      setError(requestError instanceof Error ? requestError.message : 'Failed to load chats')
    } finally {
      setLoadingConversations(false)
    }
  }

  const fetchMessages = async (conversationId, workspaceId) => {
    if (!session?.accessToken || !conversationId || !workspaceId) return

    setLoadingMessages(true)
    try {
      const data = await apiRequest(
        `/conversations/${conversationId}/messages?workspaceId=${workspaceId}`,
        {
          method: 'GET',
          token: session.accessToken,
        },
      )
      setMessages(data.messages || [])
    } catch (requestError) {
      if (requestError?.status === 401) {
        handleLogout()
        return
      }
      setError(requestError instanceof Error ? requestError.message : 'Failed to load messages')
    } finally {
      setLoadingMessages(false)
    }
  }

  useEffect(() => {
    if (session?.accessToken && (!session.user || !session.user.workspaces)) {
      rehydrateProfile()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.accessToken])

  useEffect(() => {
    if (!activeWorkspaceId && workspaces.length) {
      setActiveWorkspaceId(workspaces[0].id)
    }
  }, [activeWorkspaceId, workspaces])

  useEffect(() => {
    if (session?.accessToken && activeWorkspaceId && activeTab === 'conversations') {
      fetchConversations(activeWorkspaceId)
    }
    if (activeTab !== 'conversations') {
      setSelectedConversationId(null)
      setMessages([])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.accessToken, activeWorkspaceId, activeTab])

  useEffect(() => {
    if (selectedConversationId && activeWorkspaceId && activeTab === 'conversations') {
      fetchMessages(selectedConversationId, activeWorkspaceId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedConversationId, activeWorkspaceId, activeTab])

  useEffect(() => {
    if (
      !session?.accessToken ||
      !selectedConversationId ||
      !activeWorkspaceId ||
      activeTab !== 'conversations'
    )
      return

    const socket = io(baseSocketUrl, {
      transports: ['websocket'],
      auth: { token: session.accessToken },
    })

    socket.emit('conversation:join', selectedConversationId)
    socket.on('conversation:message', (message) => {
      if (message.conversationId === selectedConversationId) {
        setMessages((prev) => [...prev, message])
      }
      setConversations((prev) =>
        prev.map((conversation) => {
          if (conversation.id === message.conversationId) {
            return { ...conversation, messages: [message] }
          }
          return conversation
        }),
      )
    })

    socketRef.current = socket

    return () => {
      socket.emit('conversation:leave', selectedConversationId)
      socket.disconnect()
      socketRef.current = null
    }
  }, [baseSocketUrl, selectedConversationId, session?.accessToken, activeWorkspaceId, activeTab])

  const handleSelectConversation = (conversationId) => {
    setSelectedConversationId(conversationId)
  }

  const handleSendMessage = async () => {
    if (
      !composer.trim() ||
      !selectedConversationId ||
      !session?.accessToken ||
      !activeWorkspaceId ||
      activeTab !== 'conversations'
    )
      return

    try {
      const response = await apiRequest(
        `/conversations/${selectedConversationId}/messages?workspaceId=${activeWorkspaceId}`,
        {
          method: 'POST',
          token: session.accessToken,
          body: JSON.stringify({ content: composer.trim() }),
        },
      )
      setComposer('')
      setMessages((prev) => [...prev, response.message])
    } catch (requestError) {
      if (requestError?.status === 401) {
        handleLogout()
        return
      }
      setError(requestError instanceof Error ? requestError.message : 'Failed to send message')
    }
  }

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedConversationId,
  )
  const activeWorkspace = workspaces.find((workspace) => workspace.id === activeWorkspaceId) ?? null

  const overviewStats = useMemo(() => {
    const activeConversations = conversations.length
    const lastUpdated =
      conversations[0]?.messages?.[0]?.createdAt ?? conversations[0]?.updatedAt ?? null
    return {
      activeConversations,
      lastUpdated: lastUpdated
        ? new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : '—',
      automationCoverage: '82%',
      csat: '4.7/5',
    }
  }, [conversations])

  const playbookTimeline = [
    {
      title: 'Missing shipment incident',
      description: 'Automation routed courier follow-up and notified BrightBox channel.',
      time: '09:42 • Ops • SLA 12m',
    },
    {
      title: 'PulseWave renewal',
      description: 'Account exec and finance approved term sheet via playbook.',
      time: '08:15 • Revenue • SLA 2h',
    },
    {
      title: 'Northwind insights',
      description: 'AI summariser compiled sentiment and surfaced 3 product requests.',
      time: 'Yesterday • Product • SLA 6h',
    },
  ]

  const automationPlaybooks = [
    {
      id: 'sla-guard',
      name: 'SLA Guardrail',
      status: 'Live',
      description:
        'Monitors critical conversations and auto escalates if SLA breach risk detected.',
      coverage: '68% of priority chats',
    },
    {
      id: 'copilot-summary',
      name: 'AI Copilot Summaries',
      status: 'Live',
      description:
        'Auto-summarises conversations and posts highlights to your #mission-control channel.',
      coverage: 'All workspaces',
    },
    {
      id: 'renewal-handshake',
      name: 'Renewal Handshake',
      status: 'Beta',
      description:
        'Coordinates customer success, finance, and legal for renewals with templated tasks.',
      coverage: '3 revenue teams',
    },
  ]

  const insightHighlights = [
    {
      label: 'Resolution time',
      value: '11m',
      change: '+18% faster this week',
    },
    {
      label: 'Automation assist rate',
      value: '54%',
      change: '+6 pts vs target',
    },
    {
      label: 'Customer sentiment',
      value: 'Positive',
      change: '↑ 0.3 vs last week',
    },
    {
      label: 'Top intent',
      value: 'Fulfilment delays',
      change: '32% of conversations',
    },
  ]

  const cta = [
    <button key="invite" type="button" className="btn btn--ghost btn--compact">
      <FiUserPlus aria-hidden="true" />
      Invite
    </button>,
    <button
      key="logout"
      type="button"
      className="btn btn--ghost btn--compact"
      onClick={handleLogout}
    >
      <FiLogOut aria-hidden="true" />
      Sign out
    </button>,
  ]

  const workspaceHeader = (
    <div className="workspace__context">
      <div>
        <span className="workspace__organisation">{organisation?.name}</span>
        <h1>Conversation Mission Control</h1>
        <p>
          Coordinate every customer moment, automate follow-ups, and keep your teams aligned inside a
          shared workspace.
        </p>
      </div>
      <div className="workspace__selector">
        <label htmlFor="workspace-select">Workspace</label>
        <select
          id="workspace-select"
          value={activeWorkspaceId ?? ''}
          onChange={(event) => setActiveWorkspaceId(event.target.value)}
        >
          {workspaces.map((workspace) => (
            <option key={workspace.id} value={workspace.id}>
              {workspace.name} {workspace.role ? `• ${workspace.role}` : ''}
            </option>
          ))}
        </select>
      </div>
    </div>
  )

  if (!activeWorkspaceId) {
    return (
      <div className="workspace">
        <header className="workspace__header">
          <Navbar links={navLinks} cta={cta} />
        </header>
        <main className="workspace__body workspace__body--empty">
          <div className="workspace__empty">
            <h2>We’re preparing your organisation</h2>
            <p>
              Complete sign-up or invite teammates to create your first workspace. Refresh once you
              see it appear.
            </p>
            <button type="button" className="btn btn--primary btn--large" onClick={rehydrateProfile}>
              Refresh workspaces
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="workspace">
      <header className="workspace__header workspace__header--with-context">
        <Navbar links={navLinks} cta={cta} />
        {workspaceHeader}
        <nav className="workspace__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`workspace__tab ${activeTab === tab.id ? 'workspace__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {activeTab === 'conversations' ? (
        <main className="workspace__body">
          <aside className="workspace__rail">
            <div className="workspace__rail-head">
              <span>{activeWorkspace?.name ?? 'Workspace'}</span>
              <button type="button">
                <FiPlus aria-hidden="true" />
              </button>
            </div>
            <ul>
              {leftNav.map((item) => (
                <li key={item.label} className={item.active ? 'active' : ''}>
                  <span className="icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </aside>

          <section className="workspace__conversations">
            <header className="workspace__section-head">
              <div>
                <h2>Live conversations</h2>
                <p>Track every thread and assign copilots instantly.</p>
              </div>
              <button type="button" className="btn btn--primary btn--compact">
                <FiPlus aria-hidden="true" />
                New chat
              </button>
            </header>

            <div className="workspace__search">
              <FiSearch aria-hidden="true" />
              <input type="search" placeholder="Search conversations" />
            </div>

            <ul className="workspace__list">
              {loadingConversations ? (
                <li className="workspace__list-item">Loading conversations…</li>
              ) : conversations.length ? (
                conversations.map((conversation) => {
                  const lastMessage = conversation.messages?.[0]
                  return (
                    <li
                      key={conversation.id}
                      className={`workspace__list-item ${
                        conversation.id === selectedConversationId ? 'unread' : ''
                      }`}
                      onClick={() => handleSelectConversation(conversation.id)}
                      role="presentation"
                    >
                      <div>
                        <h3>{conversation.title}</h3>
                        <p>{lastMessage?.content || 'No messages yet'}</p>
                      </div>
                      <div className="workspace__list-meta">
                        <span className="workspace__time">
                          {lastMessage
                            ? new Date(lastMessage.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })
                            : ''}
                        </span>
                      </div>
                    </li>
                  )
                })
              ) : (
                <li className="workspace__list-item">No conversations yet</li>
              )}
            </ul>
          </section>

          <section className="workspace__chat">
            <header className="workspace__chat-head">
              <div>
                <h2>{selectedConversation?.title ?? 'Select a conversation'}</h2>
                <p>
                  {selectedConversation
                    ? `Participants: ${selectedConversation.participants
                        .map((participant) => participant.user.firstName)
                        .join(', ')}`
                    : 'Stay connected with your team'}
                </p>
              </div>
              <div className="workspace__chat-actions">
                <button type="button" className="btn btn--ghost btn--compact">
                  <FiPhoneCall aria-hidden="true" />
                  Call
                </button>
                <button type="button" className="btn btn--ghost btn--compact">
                  <FiSettings aria-hidden="true" />
                  Automations
                </button>
              </div>
            </header>

            <div className="workspace__messages">
              {error ? <p className="workspace__error">{error}</p> : null}
              {loadingMessages ? (
                <p className="workspace__loading">Loading messages…</p>
              ) : messages.length ? (
                messages.map((message) => {
                  const isSelf = message.authorId === session?.user?.id
                  const messageType = isSelf ? 'self' : 'other'
                  return (
                    <article
                      key={message.id}
                      className={`workspace__message workspace__message--${messageType}`}
                    >
                      <div className="workspace__message-meta">
                        <span>
                          {isSelf
                            ? 'You'
                            : `${message.author.firstName} ${message.author.lastName}`}{' '}
                        </span>
                        <span>
                          {new Date(message.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <p>{message.content}</p>
                    </article>
                  )
                })
              ) : (
                <p className="workspace__loading">No messages yet. Start the conversation!</p>
              )}
            </div>

            <footer className="workspace__composer">
              <div className="workspace__composer-field">
                <textarea
                  placeholder="Draft your reply or ask copilot for insight…"
                  value={composer}
                  onChange={(event) => setComposer(event.target.value)}
                  disabled={!selectedConversationId}
                />
                <div className="workspace__composer-hints">
                  <span>/summarise</span>
                  <span>/handoff</span>
                  <span>/schedule</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn--primary btn--large"
                onClick={handleSendMessage}
                disabled={!selectedConversationId || !composer.trim()}
              >
                Send update
                <FiMessageCircle aria-hidden="true" />
              </button>
            </footer>
          </section>
        </main>
      ) : (
        <main className="workspace__body workspace__body--single">
          {activeTab === 'overview' ? (
            <section className="workspace__panel">
              <div className="workspace__grid workspace__grid--stats">
                <article className="workspace__card workspace__card--gradient">
                  <span className="workspace__card-label">Active conversations</span>
                  <strong>{overviewStats.activeConversations}</strong>
                  <p>Threads in progress across every mission-critical workflow.</p>
                </article>
                <article className="workspace__card">
                  <span className="workspace__card-label">Automation coverage</span>
                  <strong>{overviewStats.automationCoverage}</strong>
                  <p>Of conversations receive AI co-pilot suggestions or auto-actions.</p>
                </article>
                <article className="workspace__card">
                  <span className="workspace__card-label">Latest update</span>
                  <strong>{overviewStats.lastUpdated}</strong>
                  <p>The mission control room is synchronised in near real-time.</p>
                </article>
                <article className="workspace__card">
                  <span className="workspace__card-label">Customer sentiment</span>
                  <strong>{overviewStats.csat}</strong>
                  <p>Based on AI-powered tone classification over the last 7 days.</p>
                </article>
              </div>

              <div className="workspace__timeline">
                <h3>Today’s mission highlights</h3>
                <ul>
                  {playbookTimeline.map((item) => (
                    <li key={item.title}>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </div>
                      <span>{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          {activeTab === 'automations' ? (
            <section className="workspace__panel">
              <header className="workspace__section-head workspace__section-head--inline">
                <div>
                  <h2>Automation playbooks</h2>
                  <p>Orchestrate human and AI collaboration with trust and transparency.</p>
                </div>
                <button type="button" className="btn btn--primary btn--compact">
                  <FiPlus aria-hidden="true" />
                  New playbook
                </button>
              </header>
              <div className="workspace__grid workspace__grid--cards">
                {automationPlaybooks.map((playbook) => (
                  <article key={playbook.id} className="workspace__card workspace__card--playbook">
                    <div className="workspace__card-head">
                      <span className={`workspace__badge workspace__badge--${playbook.status.toLowerCase()}`}>
                        {playbook.status}
                      </span>
                      <h3>{playbook.name}</h3>
                    </div>
                    <p>{playbook.description}</p>
                    <footer>
                      <span>{playbook.coverage}</span>
                      <button type="button" className="link-button">
                        View details
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {activeTab === 'integrations' ? (
            <section className="workspace__panel">
              <header className="workspace__section-head workspace__section-head--inline">
                <div>
                  <h2>Connected systems</h2>
                  <p>Bring your existing stack into Mission Control in minutes.</p>
                </div>
                <button type="button" className="btn btn--ghost btn--compact">
                  Manage secrets
                </button>
              </header>
              <div className="workspace__grid workspace__grid--cards">
                {connectorsPreset.map((connector) => (
                  <article key={connector.id} className="workspace__card workspace__card--connector">
                    <div className="workspace__card-head">
                      <h3>{connector.name}</h3>
                      <span className={`workspace__badge workspace__badge--${connector.status}`}>
                        {connector.status === 'connected' ? 'Connected' : 'Pending'}
                      </span>
                    </div>
                    <p>{connector.description}</p>
                    <footer>
                      <span>Last sync • {connector.lastSync}</span>
                      <button type="button" className="link-button">
                        {connector.actions?.[0] ?? 'Configure'}
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {activeTab === 'insights' ? (
            <section className="workspace__panel">
              <header className="workspace__section-head">
                <div>
                  <h2>Mission analytics</h2>
                  <p>Understand the health of every customer journey with real-time insights.</p>
                </div>
              </header>

              <div className="workspace__grid workspace__grid--stats">
                {insightHighlights.map((insight) => (
                  <article key={insight.label} className="workspace__card">
                    <span className="workspace__card-label">{insight.label}</span>
                    <strong>{insight.value}</strong>
                    <p>{insight.change}</p>
                  </article>
                ))}
              </div>

              <div className="workspace__panel-chart">
                <h3>Automation assist trend</h3>
                <p>
                  AI copilots are assisting more frontline teammates every day. Peak coverage happens
                  during North America support hours with EMEA following close behind.
                </p>
                <div className="workspace__chart-placeholder">
                  <span>Chart placeholder</span>
                </div>
              </div>
            </section>
          ) : null}
        </main>
      )}
    </div>
  )
}

export default Chat

