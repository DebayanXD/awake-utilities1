import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Bot, Check, ChevronRight, Command, Crown, Gamepad2, Heart, Search, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import './style.css';

const invite = 'https://discordapp.com/oauth2/authorize?client_id=1567176060284567612&scope=bot&permissions=2146958847';
const support = 'https://discord.gg/z3sf4pEJ8z';

const commands = [
  ['ping','Utilities','Check the bot response time.'], ['invite','Utilities','Get the bot invite link.'],
  ['purge','Moderation','Clear messages with a moderation command.'], ['mc','Games','Minecraft-related utility.'],
  ['boosts','Utilities','View server boost information.'], ['kick','Moderation','Kick a member when you have permission.'],
  ['ban','Moderation','Ban a member when you have permission.'], ['uptime','Utilities','See how long the bot has been online.'],
  ['help','Utilities','Browse available commands.'], ['remind','Utilities','Set a reminder.'],
  ['slap','Fun','A playful interaction.'], ['tts','Utilities','Text-to-speech utility.'],
  ['calc','Utilities','Calculate an expression.'], ['cf','Games','Flip a coin.'],
  ['ship','Fun','A playful compatibility command.'], ['avatar','Utilities','View a member avatar.'],
  ['aura','Fun','Check a playful aura score.'], ['iq','Fun','Get a playful IQ score.'],
  ['warn','Moderation','Warn a member.'], ['bj','Games','Play blackjack.'],
  ['fight','Games','Start a fun fight interaction.'], ['role','Moderation','Manage member roles.'],
  ['roleinfo','Utilities','View information about a role.'], ['rps','Games','Play rock-paper-scissors.'],
  ['mines','Games','Play Mines.'], ['hug','Fun','Send a friendly hug interaction.'],
  ['ai','AI','Use the bot AI feature.'], ['ttt','Games','Play tic-tac-toe.']
];

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(commands.map(c => c[1]))];
  const filtered = useMemo(() => commands.filter(c =>
    (category === 'All' || c[1] === category) &&
    (c[0] + ' ' + c[2]).toLowerCase().includes(query.toLowerCase())
  ), [query, category]);

  return <div className="site">
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-icon"><Bot size={22}/></span><span>awake<span className="brand-light"> utilities</span></span></a>
      <nav><a href="#features">Features</a><a href="#commands">Commands</a><a href="#about">About</a></nav>
      <a className="nav-cta" href={invite} target="_blank" rel="noreferrer">Add to Discord <ArrowUpRight size={16}/></a>
    </header>

    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> YOUR SERVER, UPGRADED</div>
          <h1>One bot.<br/><span>Endless</span> possibilities.</h1>
          <p className="hero-sub">Meet Awake Utilities — your all-in-one Discord companion for moderation, utility, games and good times.</p>
          <div className="hero-actions"><a className="primary" href={invite} target="_blank" rel="noreferrer">Invite Awake <ArrowUpRight size={17}/></a><a className="secondary" href={support} target="_blank" rel="noreferrer">Join support server <ChevronRight size={17}/></a></div>
          <div className="trust"><ShieldCheck size={17}/> Built for communities that want more from Discord.</div>
        </div>
        <div className="hero-art" aria-label="Abstract purple 3D orb illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="orb"><div className="orb-shine"/><Sparkles className="orb-star" size={38}/></div>
          <div className="float-card float-top"><Zap size={17}/> Fast & reliable</div>
          <div className="float-card float-bottom"><ShieldCheck size={17}/> Server tools</div>
          <div className="art-caption">AWAKE / 001</div>
        </div>
      </section>

      <section className="stats wrap">
        <div><strong>28+</strong><span>Listed commands</span></div><div><strong>24/7</strong><span>Always ready*</span></div><div><strong>All-in-one</strong><span>Server companion</span></div>
      </section>

      <section id="features" className="section wrap">
        <div className="section-heading"><div className="eyebrow">WHAT AWAKE CAN DO</div><h2>Everything your server needs.</h2><p>Useful tools and fun features, brought together in one place.</p></div>
        <div className="feature-grid">
          <article className="feature"><span className="feature-icon violet"><ShieldCheck/></span><h3>Automatic moderation</h3><p>Automatic moderation helps keep your community aligned with your server rules.</p></article>
          <article className="feature"><span className="feature-icon blue"><Command/></span><h3>Everyday utilities</h3><p>Quick tools for calculations, reminders, avatars and more.</p></article>
          <article className="feature"><span className="feature-icon pink"><Gamepad2/></span><h3>Games & fun</h3><p>Bring a little friendly competition and interaction to your server.</p></article>
          <article className="feature"><span className="feature-icon gold"><Sparkles/></span><h3>AI & creativity</h3><p>Creative commands and playful ways to keep conversations moving.</p></article>
        </div>
      </section>

      <section id="commands" className="section commands-section">
        <div className="wrap">
          <div className="section-heading"><div className="eyebrow">COMMAND DIRECTORY</div><h2>Find your next command.</h2><p>A selection of commands to explore. More may be available in the bot.</p></div>
          <div className="command-tools"><div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search commands..."/></div><div className="filters">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div></div>
          <div className="command-grid">{filtered.map(([name,cat,desc])=><article className="command" key={name}><div><code>/{name}</code><span>{cat}</span></div><p>{desc}</p></article>)}</div>
          {filtered.length===0 && <p className="empty">No commands match that search.</p>}
          <p className="fineprint">Command availability and permissions may vary by server configuration.</p>
        </div>
      </section>

      <section id="about" className="section wrap about">
        <div className="about-card"><div className="about-copy"><div className="eyebrow">MEET AWAKE UTILITIES</div><h2>Make your server<br/>feel more alive.</h2><p>From everyday tasks to community fun, Awake Utilities brings a versatile toolkit to your Discord server.</p><a className="primary" href={invite} target="_blank" rel="noreferrer">Get started <ArrowUpRight size={17}/></a></div><div className="about-mark"><Crown size={78}/><span>AWAKE</span></div></div>
      </section>

      <section className="section wrap support">
        <div className="support-icon"><Heart size={25}/></div><div><div className="eyebrow">SUPPORT THE PROJECT</div><h2>Help Awake keep growing.</h2><p>If you choose to support the project, use a payment method shared by the project owner with appropriate permission and adult guidance.</p></div>
      </section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#"><span className="brand-icon"><Bot size={19}/></span>awake utilities</a><span>Made for Discord communities.</span><a href={support} target="_blank" rel="noreferrer">Support server <ArrowUpRight size={14}/></a></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
