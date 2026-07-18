import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  MessageSquare, 
  Send, 
  Trash2, 
  Terminal, 
  ShieldAlert, 
  ArrowUpRight,
  Database,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import { getAIResponse } from '../services/mockData'

function AIChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Investigo Intelligence AI online. Access level: **CONFIDENTIAL**. I have parsed the KSP Crime & Investigation Database. You can ask me questions about cases, suspects, vehicle logs, or query summaries. For example: \n\n* *\'Summarize cyber crimes\'* \n* *\'Find details on Kiran Kumar\'* \n* *\'Which cases involve vehicle KA-03-MJ-5678?\'*',
      citations: [],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const suggestions = [
    "Summarize cyber crimes",
    "Find details on Kiran Kumar",
    "Trace vehicle KA-03-MJ-5678",
    "Kalaburagi sand mining details"
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = (textToSend) => {
    const query = textToSend || input
    if (!query.trim()) return

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      sender: 'user',
      text: query,
      citations: [],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const responseData = getAIResponse(query)
      const aiMsg = {
        id: messages.length + 2,
        sender: 'ai',
        text: responseData.text,
        citations: responseData.citations,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMsg])
      setIsTyping(false)
    }, 1200)
  }

  const handleClear = () => {
    if (window.confirm("Are you sure you want to purge local chat history?")) {
      setMessages([
        {
          id: 1,
          sender: 'ai',
          text: 'Local logs purged. Investigo session restarted. Access level: **CONFIDENTIAL**.',
          citations: [],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ])
    }
  }

  // Format markdown helper for simple display parsing (* -> bold, \n -> break, ### -> header)
  const formatText = (text) => {
    return text.split('\n').map((line, index) => {
      let formattedLine = line;
      // Headers
      if (line.startsWith('### ')) {
        return <h4 key={index} className="text-sm font-extrabold text-white mt-3 mb-1 font-mono uppercase tracking-wider">{line.replace('### ', '')}</h4>
      }
      // Bullet points
      let isBullet = false;
      if (line.startsWith('* ')) {
        isBullet = true;
        formattedLine = line.replace('* ', '');
      }
      
      // Parse Bold (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(formattedLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push(formattedLine.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-sky-400 font-bold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      if (lastIndex < formattedLine.length) {
        parts.push(formattedLine.substring(lastIndex));
      }

      // Parse Code block (`text`)
      const codeRegex = /`(.*?)`/g;
      const finalParts = [];
      
      parts.forEach((part) => {
        if (typeof part === 'string') {
          let cLastIndex = 0;
          let cMatch;
          while ((cMatch = codeRegex.exec(part)) !== null) {
            if (cMatch.index > cLastIndex) {
              finalParts.push(part.substring(cLastIndex, cMatch.index));
            }
            finalParts.push(<code key={cMatch.index} className="bg-slate-900 border border-slate-800 px-1 py-0.5 rounded text-[10px] text-amber-400 font-mono">{cMatch[1]}</code>);
            cLastIndex = codeRegex.lastIndex;
          }
          if (cLastIndex < part.length) {
            finalParts.push(part.substring(cLastIndex));
          }
        } else {
          finalParts.push(part);
        }
      });

      const lineContent = finalParts.length > 0 ? finalParts : formattedLine;

      if (isBullet) {
        return <li key={index} className="ml-4 list-disc text-slate-300 my-1">{lineContent}</li>
      }
      
      return <p key={index} className="my-1.5 leading-relaxed">{lineContent}</p>;
    })
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] glass-panel border border-slate-800 rounded-xl overflow-hidden shadow-2xl relative">
      
      {/* Top Banner */}
      <div className="h-14 border-b border-slate-800 bg-[#080d19]/90 px-6 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-sky-400" />
          <div>
            <h3 className="text-xs font-bold text-white tracking-widest uppercase">Investigo AI Agent Core</h3>
            <p className="text-[9px] text-slate-500 font-mono -mt-0.5 uppercase">INTELLIGENT KSP RETRIEVAL AGENT</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded text-[9px] font-mono text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ONLINE</span>
          </div>
          <button 
            onClick={handleClear}
            className="p-1.5 rounded hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-transparent hover:border-red-900/30 transition-all cursor-pointer"
            title="Purge session history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950/25">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] flex flex-col gap-1.5`}>
              <div className="flex items-center gap-2 px-1 text-[9px] text-slate-500 font-mono">
                <span>{msg.sender === 'user' ? 'INVESTIGATOR' : 'INTELLIGENT AGENT'}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>
              
              <div className={`p-4 rounded-xl border text-xs font-sans shadow-lg ${
                msg.sender === 'user'
                  ? 'bg-sky-600/10 border-sky-500/25 text-slate-200'
                  : 'bg-[#0f172a]/80 border-slate-800 text-slate-300'
              }`}>
                {msg.sender === 'user' ? <p>{msg.text}</p> : formatText(msg.text)}

                {/* Citations / Sources Panel */}
                {msg.citations.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                    <span className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-sky-400" />
                      SECURE SOURCE CITATIONS
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {msg.citations.map((cit, idx) => (
                        <Link
                          key={idx}
                          to={cit.url}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[10px] font-mono text-sky-400 hover:text-sky-300 rounded flex items-center gap-1 transition-all"
                        >
                          <span>{cit.name}</span>
                          <ArrowUpRight className="w-3 h-3 text-slate-500" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing Loader */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] text-slate-500 font-mono px-1">INTELLIGENT AGENT THINKING...</span>
              <div className="p-4 bg-slate-900/60 border border-slate-850 rounded-xl text-slate-400 text-xs flex gap-1 items-center font-mono">
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts row */}
      <div className="px-6 py-2 border-t border-slate-850 bg-[#080d19]/40 z-10 shrink-0">
        <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
          <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider shrink-0">SUGGESTIONS:</span>
          {suggestions.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(sug)}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-slate-700 text-[10px] font-mono text-slate-400 hover:text-slate-200 rounded-full cursor-pointer shrink-0 transition-all"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Input panel */}
      <div className="p-4 border-t border-slate-800 bg-[#080d19]/90 z-10 shrink-0 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Query database (e.g. 'Search details on Sanjay Mehta')..."
          className="flex-1 px-4 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-sky-500 rounded-lg text-xs text-slate-200 placeholder-slate-650 focus:outline-none transition-all font-mono"
        />
        <button
          onClick={() => handleSend()}
          className="p-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg cursor-pointer transition-all border border-sky-500/20"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  )
}

export default AIChat
