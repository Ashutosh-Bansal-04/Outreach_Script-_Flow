import { useState } from "react";

// ─── FREELANCING NODES ────────────────────────────────────────────────────────
const F = {
  start: {
    type: "send", stage: "Stage 1", title: "🚀 Initial DM",
    platform: "Instagram / Facebook DM",
    message: `Hey [Name]! I was looking up [plumbers/salons/gyms] in [City] and came across [Business Name] — [X] reviews is honestly pretty solid. Just curious, are most of your customers finding you through Google or mostly word of mouth?`,
    tip: "Replace [X] with their actual Google review count. This one detail proves you actually looked them up — not a copy-paste blast.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s2" },
      { label: "⏰  No Reply — after 3 days", type: "wait", next: "fu1" },
    ],
  },
  fu1: {
    type: "followup", stage: "Follow-up 1", title: "⏰ First Follow-up",
    platform: "Same DM thread",
    message: `Hey [Name], just checking in — I know things get busy! Did you get a chance to see my previous message? 😊`,
    tip: "Keep it short and warm. Don't re-pitch here. Just a soft nudge — one line is enough.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s2" },
      { label: "⏰  No Reply — after 3 more days", type: "wait", next: "fu2" },
    ],
  },
  fu2: {
    type: "followup", stage: "Follow-up 2 (Final)", title: "🏁 Last Attempt",
    platform: "Same DM thread",
    message: `Hey [Name], last one from me! I noticed [Business Name] doesn't have a website yet. I help local businesses like yours get online quickly and affordably — if that's ever something you'd want to explore, I'd love to help. No pressure at all 🙂`,
    tip: "This is your final message. Keep it light — no guilt-tripping. If no reply after this, move on. Volume wins.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s2" },
      { label: "❌  Still No Reply — archive", type: "wait", next: "archive" },
    ],
  },
  s2: {
    type: "send", stage: "Stage 2", title: "💬 Bridge to Website Question",
    platform: "Reply in DM thread",
    message: `That's great to hear! [Respond naturally to what they said — 1 sentence]. By the way — do you have a website where customers can find your services, or is it mostly just the Google listing and word of mouth?`,
    tip: "ALWAYS respond to what they said first. Never skip straight to the question — it reads as robotic. One genuine sentence of acknowledgment changes everything.",
    branches: [
      { label: "✅  Yes — They have a website", type: "pos", next: "s3yes" },
      { label: "❌  No — No website at all", type: "neg", next: "s3no" },
    ],
  },
  s3yes: {
    type: "send", stage: "Stage 3a", title: "🌐 Probe Website Quality",
    platform: "Continue conversation",
    message: `Oh nice! Is it getting you good traffic, or is it more of a placeholder at this point?`,
    tip: "This question lets them reveal whether they're happy with it. Don't assume — let them tell you the problem themselves.",
    branches: [
      { label: "✅  Website is working well", type: "pos", next: "exitgood" },
      { label: "⚠️  Not great / Low traffic / Outdated", type: "neg", next: "upgradepitch" },
    ],
  },
  exitgood: {
    type: "exit", stage: "Graceful Exit", title: "👋 Exit — Website Working Well",
    platform: "Final reply",
    message: `That's awesome! Sounds like you've got things dialed in. Best of luck with [Business Name]! 🙌`,
    tip: "No pitch. They don't need you right now. Leave a warm impression — they might refer you to someone who does.",
    branches: [],
  },
  upgradepitch: {
    type: "send", stage: "Stage 4a", title: "🔧 Website Upgrade Pitch",
    platform: "Continue conversation",
    message: `Honestly that's super common — most local business sites look outdated on mobile or just don't rank on Google anymore. I help businesses like yours fix exactly that — make it faster, mobile-friendly, and actually show up when people search. Would a quick 10-minute chat be worth it to see if I can help?`,
    tip: "Lead with the problem they just confirmed. Don't list your services — sell the outcome they care about.",
    branches: [
      { label: "✅  Yes / Interested", type: "pos", next: "close" },
      { label: "❌  No / Not interested", type: "neg", next: "exitpolite" },
      { label: "🤔  Maybe / Want more info first", type: "neutral", next: "portfolio" },
    ],
  },
  s3no: {
    type: "send", stage: "Stage 3b", title: "🎯 No-Website Soft Pitch",
    platform: "Continue conversation",
    message: `Got it — honestly that's really common for businesses your size! I work with local businesses to get them a clean, fast website that shows up on Google and makes it easy for customers to reach out. Not a big agency thing — just a straightforward site that actually works. Would that even be something worth a quick conversation, or are you happy with how things are?`,
    tip: `The ending — "or are you happy with how things are?" — removes pressure. Counterintuitively this gets more yes responses. Don't cut it.`,
    branches: [
      { label: "✅  Yes / Interested", type: "pos", next: "close" },
      { label: "❌  No / Not interested", type: "neg", next: "exitpolite" },
      { label: "🤔  Maybe / Want more info first", type: "neutral", next: "portfolio" },
    ],
  },
  close: {
    type: "close", stage: "🎯 Close", title: "📅 Book the Call",
    platform: "Continue conversation",
    message: `Perfect! I'd love to show you a couple of examples of sites I've done for similar businesses. Can we jump on a quick 15-minute call this week? You pick the time — I'm flexible.`,
    tip: "Put the scheduling power in their hands. Follow up with Calendly or just say 'any day after 5pm works for me'.",
    branches: [],
  },
  exitpolite: {
    type: "exit", stage: "Polite Exit", title: "👋 Polite Exit",
    platform: "Final reply",
    message: `Totally fair! If anything changes down the road or you ever want to explore it, feel free to reach back out — I'll be around. Best of luck with [Business Name]! 🙌`,
    tip: "Never push after a no. A warm exit leaves the door open — they might refer you to someone who needs a website.",
    branches: [],
  },
  portfolio: {
    type: "send", stage: "Stage 4b", title: "📁 Send Portfolio",
    platform: "Continue conversation",
    message: `Of course, no rush at all! Here are a couple of examples of sites I've built — [Portfolio Link]. Take a look when you get a chance. If anything catches your eye or you want to know what something like that would cost for your business, just let me know!`,
    tip: "Send your Levare Digital + Animohub links. If you have any local business examples specifically, lead with those — they relate better.",
    branches: [
      { label: "✅  They liked it / Want to talk", type: "pos", next: "close" },
      { label: "❌  Still not interested", type: "neg", next: "exitpolite" },
      { label: "⏰  No Reply — after 5 days", type: "wait", next: "portfoliofu" },
    ],
  },
  portfoliofu: {
    type: "followup", stage: "Portfolio Follow-up", title: "⏰ Portfolio Follow-up",
    platform: "Same DM thread",
    message: `Hey [Name], just checking if you got a chance to look at those examples! Even if the timing isn't right now, I'd genuinely love to know what you think. No pressure at all 🙂`,
    tip: "One follow-up max after sending the portfolio. If no reply after this, archive the lead.",
    branches: [
      { label: "✅  They Replied / Interested", type: "pos", next: "close" },
      { label: "❌  No Reply — archive", type: "wait", next: "archive" },
    ],
  },
  archive: {
    type: "archive", stage: "Archive", title: "📂 Archive This Lead",
    message: `Move to your cold list. Come back in 30–45 days with a completely fresh opener — mention something new you've built or a result you got for a client. Timing is often the real issue, not interest.\n\nTrack all outreach: Name | Business | Platform | Date | Stage | Notes. Your contact list is a long-term asset.`,
    tip: "A 20–30% reply rate on cold DMs is actually strong. Most leads just need better timing.",
    branches: [],
  },
};

// ─── INTERNSHIP NODES ─────────────────────────────────────────────────────────
const I = {
  start: {
    type: "send", stage: "Stage 1", title: "🔗 LinkedIn Connection Request",
    platform: "LinkedIn — Connection Note (300 char limit)",
    message: `Hi [Name] — I've been following what [Company] is building. The [specific feature / product] approach is really interesting. Would love to connect and learn more about the direction you're heading!`,
    tip: "Reference something REAL — a product they built, a post they wrote, or their company's niche. Generic requests get ignored. 2 minutes of research doubles your acceptance rate.",
    branches: [
      { label: "✅  They Accepted", type: "pos", next: "s2" },
      { label: "⏰  Not Accepted — after 7 days", type: "wait", next: "email" },
    ],
  },
  s2: {
    type: "send", stage: "Stage 2", title: "💬 Opening DM",
    platform: "LinkedIn DM — send within 24 hours of acceptance",
    message: `Thanks for connecting, [Name]! I noticed [Company] is building in the [fintech/edtech/SaaS] space — are you currently running a React + Node stack, or something different on the backend?\n\nAsking because I'm a final-year CS student looking for a team where I can push real features — wanted to understand what you're building before pitching myself.`,
    tip: `"Before pitching myself" is the key phrase. It signals self-awareness and respect for their time. Most students pitch immediately — this stands out.`,
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s3" },
      { label: "⏰  No Reply — after 5 days", type: "wait", next: "fu1" },
    ],
  },
  s3: {
    type: "send", stage: "Stage 3", title: "🚀 Full Introduction",
    platform: "LinkedIn DM — reply to their message",
    message: `That's a solid stack! For context — I'm Ashutosh, final-year CS student at KCC Institute, Greater Noida. I've built and deployed MERN apps — a social platform with auth + real-time feed, and a client site using React 19, Three.js, and GSAP.\n\nI also run a small agency on the side doing web dev and lead gen for clients, so I'm used to shipping under real deadlines — not just assignment deadlines.\n\nIf you ever have bandwidth for an intern who can contribute from day one, I'd love a short conversation. No pressure either way.`,
    tip: "The agency mention is your biggest differentiator. Most interns are purely academic — you're running real operations with real clients. Lead with that, not your college name.",
    branches: [
      { label: "✅  Yes / Open to it / Let's talk", type: "pos", next: "bookcall" },
      { label: "❌  Not hiring right now", type: "neg", next: "stayconnected" },
      { label: "🤔  Send portfolio / Want more info", type: "neutral", next: "sendportfolio" },
    ],
  },
  fu1: {
    type: "followup", stage: "Follow-up 1", title: "⏰ Follow-up DM",
    platform: "LinkedIn DM",
    message: `Hey [Name], I know your inbox is packed! Just a quick follow-up — I recently pushed [specific feature] to my [project name] and wanted to share. Still the same ask: if you ever have room for an intern who can actually ship features, I'd love a short chat. No worries if the timing isn't right!`,
    tip: "Mention something specific you just built — makes it feel like a genuine update, not a copy-paste follow-up. Always come back with more to show.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s3" },
      { label: "❌  No Reply — switch to email", type: "wait", next: "email" },
    ],
  },
  sendportfolio: {
    type: "send", stage: "Stage 4", title: "📁 Send Portfolio",
    platform: "LinkedIn DM",
    message: `Of course! Here's what I've been working on:\n\n• MERN Social App: [GitHub Link] — auth, real-time feed, deployed on Render + Vercel\n• Levare Digital: [Live Link] — React 19, Three.js, GSAP — client project, live in production\n• GitHub: [Link] | LinkedIn: [Link]\n\nHappy to walk through any of it on a quick call if that's easier!`,
    tip: "Always lead with LIVE links, not just GitHub. Seeing something live and working is far more impressive than reading source code.",
    branches: [
      { label: "✅  Interested / Want a call", type: "pos", next: "bookcall" },
      { label: "❌  Not the right fit", type: "neg", next: "stayconnected" },
      { label: "⏰  No Reply — after 4 days", type: "wait", next: "portfoliofu" },
    ],
  },
  portfoliofu: {
    type: "followup", stage: "Portfolio Follow-up", title: "⏰ Portfolio Follow-up",
    platform: "LinkedIn DM",
    message: `Hey [Name], just wanted to check if you got a chance to look through those links! Even if the timing isn't right, I'd genuinely love to know what you think of the work — always looking to improve.`,
    tip: "Asking for feedback is a softer ask than asking for an internship. Sometimes this gets an 'actually, let's chat' response.",
    branches: [
      { label: "✅  They Replied / Interested", type: "pos", next: "bookcall" },
      { label: "❌  No Reply — archive", type: "wait", next: "archive" },
    ],
  },
  bookcall: {
    type: "close", stage: "🎯 Close", title: "📅 Book the Technical Call",
    platform: "LinkedIn DM",
    message: `That's great to hear! I can share my GitHub and walk through the live projects in detail. Would a quick 20-minute call work this week? You can throw any technical questions at me — I'm comfortable with a screen share too.`,
    tip: "Saying 'screen share' and 'technical questions' signals you're not afraid of being tested. Confidence builds trust faster than credentials.",
    branches: [],
  },
  stayconnected: {
    type: "exit", stage: "Stay Connected", title: "🤝 Stay Connected",
    platform: "LinkedIn DM",
    message: `Totally understand! Would it be alright if I stayed connected and reached out again when you're hiring? I'll keep building in the meantime — and I'll have more to show next time! 😊`,
    tip: "Most 'nos' are timing issues. People who said no 2 months ago sometimes reach back when they suddenly need someone.",
    branches: [],
  },
  email: {
    type: "send", stage: "Email Outreach", title: "📧 Switch to Email",
    platform: "Email — find via Hunter.io (free 25/mo) or Apollo",
    message: `Subject: MERN Intern — can ship features, not just learn them\n\nHi [Name],\n\nI'm Ashutosh Bansal, a final-year B.Tech CS student applying for a full-stack internship.\n\nQuick snapshot:\n• Built + deployed a MERN social app — auth, real-time feed, Render/Vercel [GitHub link]\n• Client project: Levare Digital — React 19, Three.js, GSAP, in production [Live link]\n• Running Animohub Studio as Technical Lead — web dev + lead gen for real clients\n\nLooking for a team where I can ship real features and learn from senior engineers. Happy to do a technical screen or share more samples.\n\nPortfolio: [link] | GitHub: [link] | LinkedIn: [link]\n\nAshutosh Bansal\n[Phone] | [Email]`,
    tip: "The subject line is your most valuable asset. 'Can ship features, not just learn them' is specific and confident — it gets opened. Don't make it generic.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s3" },
      { label: "⏰  No Reply — after 7 days", type: "wait", next: "emailfu" },
    ],
  },
  emailfu: {
    type: "followup", stage: "Email Follow-up", title: "⏰ Email Follow-up",
    platform: "Reply to the SAME email thread",
    message: `Hi [Name],\n\nJust following up on my message from last week — wanted to make sure it didn't get buried. I've since pushed [specific update] to my [project name] and would love to share it.\n\nHappy to keep it to a 15-minute call if that's easier. Thanks for your time either way!\n\nAshutosh`,
    tip: "Reply to the SAME thread — not a new email. It keeps context and shows clean persistence, not desperation.",
    branches: [
      { label: "✅  They Replied", type: "pos", next: "s3" },
      { label: "❌  No Reply — archive", type: "wait", next: "archive" },
    ],
  },
  archive: {
    type: "archive", stage: "Archive", title: "📂 Archive This Lead",
    message: `Move to cold list. Revisit in 45–60 days with a fresh message referencing something new you've built. Always come back with more to show.\n\nTrack outreach in a spreadsheet — Name | Company | Stage | Date | Notes. Your contact list is a long-term career asset.`,
    tip: "Some leads need 3–4 touchpoints over months before converting. Don't write people off permanently — just park them.",
    branches: [],
  },
};

// ─── STYLE CONFIG ─────────────────────────────────────────────────────────────
const TYPE_CFG = {
  send:     { accent: "#3b82f6", bg: "#060f1e", badge: "SEND",       badgeBg: "#1e3a5f" },
  followup: { accent: "#a78bfa", bg: "#0a0618", badge: "FOLLOW-UP",  badgeBg: "#3b2266" },
  close:    { accent: "#f59e0b", bg: "#100a00", badge: "CLOSE 🎯",   badgeBg: "#78350f" },
  exit:     { accent: "#6b7280", bg: "#0a0c10", badge: "EXIT",       badgeBg: "#1f2937" },
  archive:  { accent: "#ef4444", bg: "#100404", badge: "ARCHIVE",    badgeBg: "#7f1d1d" },
};

const BRANCH_CFG = {
  pos:     { bg: "#061810", border: "#14532d", text: "#86efac" },
  neg:     { bg: "#180606", border: "#7f1d1d", text: "#fca5a5" },
  neutral: { bg: "#111008", border: "#78716c", text: "#d6d3d1" },
  wait:    { bg: "#06081a", border: "#3730a3", text: "#a5b4fc" },
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function ScriptFlow() {
  const [tab, setTab]         = useState("freelancing");
  const [nodeId, setNodeId]   = useState("start");
  const [history, setHistory] = useState([]);
  const [copied, setCopied]   = useState(false);

  const nodes   = tab === "freelancing" ? F : I;
  const node    = nodes[nodeId] || nodes["start"];
  const ts      = TYPE_CFG[node.type] || TYPE_CFG.send;
  const pathIds = [...history, nodeId];

  const switchTab = (t) => { setTab(t); setNodeId("start"); setHistory([]); setCopied(false); };
  const go        = (id) => { setHistory(h => [...h, nodeId]); setNodeId(id); setCopied(false); };
  const back      = ()   => { if (!history.length) return; setNodeId(history[history.length - 1]); setHistory(h => h.slice(0, -1)); setCopied(false); };
  const reset     = ()   => { setNodeId("start"); setHistory([]); setCopied(false); };
  const copy      = ()   => { navigator.clipboard.writeText(node.message); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const endMsg = node.type === "close" ? "🎯 Goal reached — time to close the deal!"
               : node.type === "exit"  ? "✔ This path is complete. Move to your next lead."
               : "📂 Archive and move on.";

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: "#0d1117", minHeight: "100vh", padding: "24px 16px", color: "#c9d1d9" }}>
      <div style={{ maxWidth: "660px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "22px" }}>
          <h1 style={{ fontSize: "19px", fontWeight: "800", color: "#f0f6fc", margin: "0 0 5px", letterSpacing: "-0.02em" }}>
            ⚡ Outreach Script Flow
          </h1>
          <p style={{ color: "#8b949e", fontSize: "12px", margin: 0 }}>
            Follow the flow based on what actually happens in your conversation
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "5px", background: "#161b22", borderRadius: "10px", padding: "4px", marginBottom: "18px", border: "1px solid #21262d" }}>
          {[
            { id: "freelancing", icon: "🌐", label: "Freelancing", sub: "Website Clients" },
            { id: "internship",  icon: "💼", label: "Internship",  sub: "Developer Roles"  },
          ].map(t => (
            <button key={t.id} onClick={() => switchTab(t.id)} style={{
              flex: 1, padding: "9px 8px", borderRadius: "7px", border: "none", cursor: "pointer",
              background: tab === t.id ? "#1d4ed8" : "transparent",
              color: tab === t.id ? "#fff" : "#6e7681",
              transition: "all 0.2s", textAlign: "center",
            }}>
              <div style={{ fontWeight: "700", fontSize: "13px" }}>{t.icon} {t.label}</div>
              <div style={{ fontSize: "10px", opacity: 0.75, marginTop: "1px" }}>{t.sub}</div>
            </button>
          ))}
        </div>

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "14px", padding: "7px 12px", background: "#161b22", borderRadius: "8px", border: "1px solid #21262d", flexWrap: "wrap" }}>
          <span style={{ fontSize: "9px", color: "#6e7681", fontWeight: "800", letterSpacing: "0.1em", flexShrink: 0 }}>PATH</span>
          {pathIds.map((id, idx) => (
            <span key={idx} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ color: "#30363d", fontSize: "10px", margin: "0 1px" }}>›</span>
              <span style={{ fontSize: "10px", color: idx === pathIds.length - 1 ? "#58a6ff" : "#6e7681", fontWeight: idx === pathIds.length - 1 ? "700" : "400" }}>
                {nodes[id]?.stage || id}
              </span>
            </span>
          ))}
        </div>

        {/* Main Card */}
        <div style={{ background: ts.bg, border: `1.5px solid ${ts.accent}`, borderRadius: "12px", padding: "20px", marginBottom: "12px", boxShadow: `0 4px 24px ${ts.accent}14` }}>

          {/* Card top row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}>
              <span style={{ background: ts.badgeBg, color: ts.accent, fontSize: "9px", fontWeight: "800", padding: "3px 8px", borderRadius: "4px", letterSpacing: "0.08em", border: `1px solid ${ts.accent}44` }}>
                {ts.badge}
              </span>
              <span style={{ color: "#6e7681", fontSize: "11px" }}>{node.stage}</span>
            </div>
            {node.platform && (
              <span style={{ color: "#8b949e", fontSize: "10px", background: "#161b22", padding: "3px 8px", borderRadius: "4px", whiteSpace: "nowrap", border: "1px solid #21262d", flexShrink: 0 }}>
                {node.platform}
              </span>
            )}
          </div>

          <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#f0f6fc", margin: "0 0 14px", lineHeight: "1.3" }}>
            {node.title}
          </h2>

          {/* Message */}
          <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: "8px", padding: "14px", marginBottom: "10px" }}>
            <pre style={{ margin: "0 0 12px", lineHeight: "1.75", fontSize: "13px", color: "#e6edf3", whiteSpace: "pre-wrap", fontFamily: "inherit", wordBreak: "break-word" }}>
              {node.message}
            </pre>
            {node.type !== "archive" && (
              <button onClick={copy} style={{
                background: copied ? "#14532d" : "#161b22",
                border: `1px solid ${copied ? "#166534" : "#30363d"}`,
                color: copied ? "#86efac" : "#8b949e",
                padding: "5px 12px", borderRadius: "5px", cursor: "pointer",
                fontSize: "11px", fontWeight: "600", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: "5px",
              }}>
                {copied ? "✓ Copied!" : "⊕ Copy Message"}
              </button>
            )}
          </div>

          {/* Tip */}
          {node.tip && (
            <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: "6px", padding: "10px 12px", display: "flex", gap: "8px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "13px", flexShrink: 0 }}>💡</span>
              <p style={{ margin: 0, fontSize: "11.5px", color: "#8b949e", lineHeight: "1.65" }}>{node.tip}</p>
            </div>
          )}
        </div>

        {/* Branch Buttons */}
        {node.branches && node.branches.length > 0 && (
          <div style={{ marginBottom: "12px" }}>
            <p style={{ color: "#6e7681", fontSize: "9px", fontWeight: "800", letterSpacing: "0.12em", margin: "0 0 8px" }}>
              WHAT HAPPENED? →
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {node.branches.map((b, i) => {
                const bs = BRANCH_CFG[b.type] || BRANCH_CFG.neutral;
                return (
                  <button key={i} onClick={() => go(b.next)} style={{
                    background: bs.bg, border: `1px solid ${bs.border}`,
                    borderRadius: "8px", padding: "11px 14px", cursor: "pointer",
                    textAlign: "left", color: bs.text, fontSize: "13px", fontWeight: "500",
                    display: "flex", alignItems: "center", gap: "8px", transition: "opacity 0.15s",
                  }}
                    onMouseOver={e => e.currentTarget.style.opacity = "0.8"}
                    onMouseOut={e => e.currentTarget.style.opacity = "1"}
                  >
                    <span style={{ flex: 1 }}>{b.label}</span>
                    <span style={{ color: "#6e7681", fontSize: "14px", flexShrink: 0 }}>→</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* End State */}
        {(!node.branches || node.branches.length === 0) && (
          <div style={{ textAlign: "center", padding: "14px 16px", background: "#161b22", borderRadius: "8px", border: "1px solid #21262d", marginBottom: "12px" }}>
            <p style={{ margin: 0, color: "#8b949e", fontSize: "12px" }}>{endMsg}</p>
          </div>
        )}

        {/* Nav */}
        <div style={{ display: "flex", gap: "8px" }}>
          {history.length > 0 && (
            <button onClick={back} style={{ background: "#161b22", border: "1px solid #30363d", color: "#c9d1d9", padding: "8px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: "500" }}>
              ← Back
            </button>
          )}
          <button onClick={reset} style={{ background: "#161b22", border: "1px solid #30363d", color: "#6e7681", padding: "8px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", marginLeft: "auto" }}>
            ↺ Restart
          </button>
        </div>

        {/* Legend */}
        <div style={{ marginTop: "20px", padding: "12px 14px", background: "#161b22", borderRadius: "8px", border: "1px solid #21262d" }}>
          <p style={{ margin: "0 0 8px", fontSize: "9px", fontWeight: "800", color: "#6e7681", letterSpacing: "0.1em" }}>LEGEND</p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {[
              { color: "#86efac", label: "Positive reply" },
              { color: "#fca5a5", label: "Negative / No" },
              { color: "#d6d3d1", label: "Maybe / Info" },
              { color: "#a5b4fc", label: "No reply" },
            ].map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: l.color, flexShrink: 0 }} />
                <span style={{ fontSize: "10px", color: "#8b949e" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#21262d", fontSize: "10px", marginTop: "16px" }}>
          Animohub Studio — Outreach Playbook
        </p>
      </div>
    </div>
  );
}
