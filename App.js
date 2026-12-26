import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════
   CONFIGURATION - Yahan se aap settings change kar sakte hain
═══════════════════════════════════════════ */
const CORRECT_PASSWORD = "2000";
const AUDIO_FILE_NAME = "/audiosongbamulaiizamusic.mp3"; // File must be in the public folder
const MUSIC_START_TIME = 0; // <--- Yahan seconds likhein (e.g., 10 matlab 10th second se shuru hoga)

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@200;300;400;500;600&family=Dancing+Script:wght@500;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: #ffffff;
    color: #2d2d44;
    font-family: 'Poppins', sans-serif;
    min-height: 100vh;
    overflow: hidden;
  }

  .aura-wrapper {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    z-index: -1;
    background: radial-gradient(circle at 50% 50%, #0f0c29 0%, #302b63 50%, #24243e 100%);
    overflow: hidden;
  }
  .aura-sphere {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.5;
    animation: float-slow 15s infinite alternate ease-in-out;
  }
  .sphere-1 { width: 60vw; height: 60vw; background: #4c1d95; top: -20%; left: -10%; }
  .sphere-2 { width: 50vw; height: 50vw; background: #7c3aed; bottom: -20%; right: -10%; animation-delay: -5s; }
  .sphere-3 { width: 40vw; height: 40vw; background: #db2777; top: 20%; right: 10%; animation-delay: -10s; }

  .dynamic-pastel-bg {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    z-index: -1;
    background: linear-gradient(-45deg, #ffe4e6, #f3e8ff, #e0f2fe, #fce7f3, #d1fae5);
    background-size: 400% 400%;
    animation: gradientMove 12s ease infinite;
  }

  @keyframes gradientMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes float-slow {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(5vw, 5vh) scale(1.1); }
  }

  .page {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    position: relative;
    z-index: 1;
    text-align: center;
  }

  .glass-card {
    background: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 30px;
    padding: 3rem 2rem;
    max-width: 800px;
    width: 100%;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.06);
  }

  .password-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(30px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 40px;
    padding: 4rem 3rem;
    width: 100%;
    max-width: 420px;
    text-align: center;
    box-shadow: 0 0 60px rgba(0,0,0,0.5);
    color: #fff;
  }
  .input-luxury {
    background: transparent; border: none; border-bottom: 2px solid rgba(255, 255, 255, 0.3);
    color: #fff; font-family: 'Poppins', sans-serif; font-size: 1.2rem; text-align: center;
    padding: 10px 0; width: 100%; outline: none; transition: all 0.3s ease; letter-spacing: 4px;
  }
  .input-luxury:focus { border-bottom-color: #f472b6; }

  .heading-luxury {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 6vw, 3rem); 
    font-weight: 700;
    background: linear-gradient(to bottom, #4a4a6a 30%, #a855f7 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1.5rem;
    line-height: 1.2;
  }

  .text-elegant {
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: 1rem; 
    color: #5a5a7a;
    line-height: 1.7;
    margin-bottom: 2.5rem;
  }

  .btn-luxury {
    background: white;
    color: #6b46c1;
    border: 1px solid rgba(168, 85, 247, 0.3);
    padding: 1rem 2.5rem;
    border-radius: 100px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.4s ease;
    text-transform: uppercase;
    letter-spacing: 2px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
  }
  .btn-luxury:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 30px rgba(168, 85, 247, 0.2);
    border-color: #a855f7;
  }

  /* GAME AREA FIXES */
  .game-window {
    width: 100%;
    max-width: 600px;
    min-height: 500px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 30px;
    padding: 2rem;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
    border: 1px solid rgba(255, 255, 255, 0.8);
  }

  .game-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    justify-content: center;
  }
  .game-card {
    aspect-ratio: 1;
    background: white;
    border-radius: 15px;
    font-size: 2rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    border: 2px solid transparent;
  }
  .game-card.matched {
    background: #d1fae5;
    border-color: #10b981;
    transform: scale(0.9);
    cursor: default;
  }

  .puzzle-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    width: 100%;
    max-width: 320px;
    margin: 0 auto;
  }
  .puzzle-piece {
    aspect-ratio: 1;
    background: white;
    border-radius: 12px;
    font-size: 1.2rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  }
  .puzzle-piece.correct {
    background: #d1fae5;
    border-color: #10b981;
    color: #10b981;
    font-weight: bold;
  }

  .bubble-area {
    width: 100%;
    height: 320px;
    position: relative;
    background: rgba(255,255,255,0.3);
    border-radius: 20px;
    overflow: hidden;
  }
  .bubble {
    position: absolute;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset -5px -5px 10px rgba(0,0,0,0.1), inset 5px 5px 10px rgba(255,255,255,0.8);
    border: 1px solid rgba(255,255,255,0.4);
  }
  .bubble-pop-effect {
    position: absolute;
    border-radius: 50%;
    border: 2px solid white;
    animation: splash 0.4s ease-out forwards;
    pointer-events: none;
  }
  @keyframes splash {
    0% { transform: scale(0.5); opacity: 1; }
    100% { transform: scale(2); opacity: 0; }
  }

  .chat-container {
    height: 300px;
    width: 100%;
    overflow-y: auto;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 20px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 15px;
    text-align: left;
  }
  .chat-msg {
    padding: 8px 15px;
    border-radius: 15px;
    max-width: 80%;
    font-size: 0.9rem;
    animation: fadeIn 0.3s ease;
  }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  .msg-bot { background: white; align-self: flex-start; color: #4a4a6a; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
  .msg-user { background: #a855f7; align-self: flex-end; color: white; }

  .letter-container {
    background: linear-gradient(135deg, #fffafb 0%, #fce7f3 100%);
    color: #1a0b2e;
    border-radius: 30px;
    max-width: 500px;
    width: 100%;
    box-shadow: 0 50px 100px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    max-height: 65vh;
  }
  .letter-content { padding: 3rem 2rem; overflow-y: auto; font-family: 'Playfair Display', serif; font-size: 1.15rem; line-height: 2; text-align: center; }
  .letter-footer { padding: 1.5rem; background: rgba(255, 255, 255, 0.4); display: flex; justify-content: center; }

  .final-heart-glow {
    font-size: 5rem;
    filter: drop-shadow(0 0 30px rgba(219, 39, 119, 0.6));
    animation: heart-pulse 2s ease-in-out infinite;
    display: block;
    margin-bottom: 1.5rem;
  }

  @keyframes heart-pulse {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.1); opacity: 1; }
  }

  .confetti-piece {
    position: absolute;
    width: 10px;
    height: 10px;
    background: #f472b6;
    top: -10px;
    border-radius: 2px;
    animation: fall 3s linear forwards;
  }
  @keyframes fall {
    to { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }

  /* MUSIC CONTROLLER */
  .music-ctrl {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(15px);
    border: 1px solid white;
    padding: 10px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    font-family: 'Poppins', sans-serif;
  }
  .music-btn {
    background: white;
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: all 0.3s;
    color: #a855f7;
  }
  .music-btn:hover { transform: scale(1.1); background: #fdf2f8; }

  @media (max-width: 600px) {
    .game-grid { grid-template-columns: repeat(3, 1fr); }
    .heading-luxury { font-size: 2.2rem; }
    .game-window { padding: 1rem; min-height: 400px; }
    .music-ctrl { top: 10px; right: 10px; }
  }
`;

// HELPER COMPONENT FOR SUCCESS
function SuccessOverlay({ message, onClear, onBackToHub }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.5 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.5 }}
      style={{
        position: 'absolute', zIndex: 100, top: 0, left: 0, width: '100%', height: '100%',
        background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        borderRadius: '30px', textAlign: 'center', padding: '20px'
      }}
    >
      <span style={{ fontSize: '4rem' }}>🎉</span>
      <h2 className="heading-luxury" style={{ fontSize: '1.8rem' }}>{message}</h2>
      <div style={{ display: 'flex', gap: '10px', flexDirection: 'column', width: '200px' }}>
        <button className="btn-luxury" onClick={onClear}>Awesome! ✨</button>
        <button className="btn-luxury" onClick={onBackToHub} style={{ backgroundColor: '#fdf2f8' }}>Back to Hub 💜</button>
      </div>
    </motion.div>
  );
}

function Confetti() {
  const pieces = [...Array(50)].map((_, i) => ({
    id: i,
    left: Math.random() * 100 + "%",
    delay: Math.random() * 2 + "s",
    color: ['#f472b6', '#a855f7', '#fbbf24', '#34d399', '#60a5fa'][Math.floor(Math.random() * 5)]
  }));

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 99 }}>
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{ left: p.left, animationDelay: p.delay, backgroundColor: p.color }} />
      ))}
    </div>
  );
}

function DarkBackground() {
  return (
    <div className="aura-wrapper">
      <div className="aura-sphere sphere-1"></div>
      <div className="aura-sphere sphere-2"></div>
      <div className="aura-sphere sphere-3"></div>
    </div>
  );
}

function PastelBackground() {
  return <div className="dynamic-pastel-bg" />;
}

function PasswordScreen({ onUnlock, onStartMusic }) {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  const checkPass = () => {
    if (pass === CORRECT_PASSWORD) {
      onStartMusic();
      onUnlock();
    } else { setError(true); setTimeout(() => setError(false), 500); }
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <DarkBackground />
      <motion.div className="password-card" initial={{ scale: 0.9, opacity: 0 }} animate={error ? { scale: 1, opacity: 1, x: [-10, 10, -10, 10, 0] } : { scale: 1, opacity: 1, x: 0 }}>
        <span style={{ fontFamily: 'Dancing Script', fontSize: '1.4rem', color: '#fbcfe8', display: 'block', marginBottom: '0.5rem' }}>Welcome, Maham...</span>
        <h2 className="heading-luxury" style={{ fontSize: "1.8rem", color: '#fff', WebkitTextFillColor: 'white' }}>Enter the Secret Key</h2>
        <div style={{ position: 'relative', margin: '2.5rem 0' }}>
          <input type="password" className="input-luxury" placeholder="••••••" value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && checkPass()} autoFocus />
        </div>
        <motion.button className="btn-luxury" onClick={checkPass} style={{ color: '#000', background: '#fff' }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Unlock the Dream 🌸</motion.button>
        {error && <p style={{ color: '#ff4d4d', fontSize: '0.8rem', marginTop: '1rem' }}>Invalid key, try again cutie 💜</p>}
      </motion.div>
    </motion.div>
  );
}

function Screen0({ onNext }) {
  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }}>
        <h1 className="heading-luxury"> Salam Miss Thakur 🌸</h1>
        <p className="text-elegant">A curated journey designed for your radiance.</p>
        <motion.button className="btn-luxury" onClick={onNext} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3 }}>Enter the Dream 🌷</motion.button>
      </motion.div>
    </motion.div>
  );
}

function Screen1({ onNext }) {
  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <motion.div className="glass-card" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}>
        <motion.span style={{ fontFamily: 'Dancing Script', fontSize: '1.6rem', color: '#d946ef', display: 'block', marginBottom: '1rem' }}>A gentle reminder...</motion.span>
        <h2 className="heading-luxury" style={{ fontSize: "2rem" }}>"makhi kya jaanay phool ki qeemat"</h2>
        <p className="text-elegant">Life is too short to be aargue just say yeain yeain yeain and moveon. 🌷</p>
        <motion.button className="btn-luxury" onClick={onNext} whileHover={{ scale: 1.05 }}>Continue ✨</motion.button>
      </motion.div>
    </motion.div>
  );
}

function Screen2({ onNext }) {
  const [revealed, setRevealed] = useState({});
  const toggle = (i) => setRevealed((prev) => ({ ...prev, [i]: !prev[i] }));
  const COMPLIMENTS = [
    { emoji: "✨", text: "Your presence is truly ethereal" },
    { emoji: "🌸", text: "You carry an unmatched grace" },
    { emoji: "💜", text: "Your smile illuminates everything" },
    { emoji: "🌙", text: "You radiate a divine energy" },
    { emoji: "💫", text: "You are genuinely one of a kind" },
    { emoji: "🩷", text: "Your heart is a sanctuary" },
  ];

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury">The Art of You 🌸</h2>
      <div className="float-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', maxWidth: '800px', marginBottom: '3rem' }}>
        {COMPLIMENTS.map((item, i) => (
          <motion.div key={i} className="float-card" onClick={() => toggle(i)} style={{ background: 'rgba(255,255,255,0.6)', border: '1px solid white', borderRadius: '20px', padding: '1.5rem', cursor: 'pointer', width: '220px', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }} whileHover={{ scale: 1.05 }}>
            <AnimatePresence mode="wait">
              {revealed[i] ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{item.emoji} {item.text}</motion.span>
              ) : (
                <span style={{ fontSize: "1.5rem", opacity: 0.6 }}>💜</span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <motion.button className="btn-luxury" onClick={onNext} whileHover={{ scale: 1.05 }}>Discover More 💜</motion.button>
    </motion.div>
  );
}

function Screen3({ onNext }) {
  const [started, setStarted] = useState(false);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  const start = () => {
    setStarted(true);
    let val = 0;
    const interval = setInterval(() => {
      val += Math.random() * 5 + 3;
      if (val >= 120) { val = 120; clearInterval(interval); setTimeout(() => setDone(true), 500); }
      setPct(Math.min(Math.round(val), 120));
    }, 60);
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury">The Cuteness Metric 💫</h2>
      {!started ? (
        <motion.button className="btn-luxury" onClick={start}>Analyze Radiance 💜</motion.button>
      ) : (
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <p className="text-elegant">Calculating ethereal grace...</p>
          <div style={{ height: '4px', background: 'rgba(0,0,0,0.1)', borderRadius: '10px', overflow: 'hidden', marginBottom: '2rem' }}>
            <motion.div style={{ height: '100%', background: 'linear-gradient(90deg, #a855f7, #f472b6)', boxShadow: '0 0 15px #db2777' }} initial={{ width: 0 }} animate={{ width: `${(pct / 120) * 100}%` }} />
          </div>
          <h3 className="heading-luxury" style={{ fontSize: "4rem", margin: "1rem 0" }}>{pct}%</h3>
          <AnimatePresence>
            {done && (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ padding: '2rem', backgroundColor: 'rgba(219, 39, 119, 0.1)', borderColor: 'rgba(244, 114, 182, 0.3)' }}>
                <p style={{ fontStyle: 'italic', color: '#86198f', fontSize: '1.1rem' }}>"Critically Overwhelming"<br/><span style={{ fontSize: '0.85rem', opacity: 0.7, fontStyle: 'normal' }}>Cuteness levels exceed known physics. 💜</span></p>
                <motion.button className="btn-luxury" onClick={onNext} style={{ marginTop: '2rem', width: '100%' }}>Proceed to Sanctuary →</motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   PRO GAMING EDITION: THE HEALING SANCTUARY (REFINED)
═══════════════════════════════════════════ */
function HealingSanctuary({ onNext }) {
  const [mode, setMode] = useState("main"); 
  const [score, setScore] = useState(0);
  const [chat, setChat] = useState([{ role: "bot", text: "Hi! I'm your healing bunny 🐰. How are you feeling today?" }]);
  const [input, setInput] = useState("");

  const getAIResponse = (text) => {
    const lower = text.toLowerCase();
    const randoms = ["Aww, you're so sweet! 💜", "I'm just a bunny, but I know you're amazing! 🐰", "Sending you a big virtual hug! 🤗", "You're radiating such positive energy! ✨"];
    if (lower.includes("sad") || lower.includes("upset")) return "I'm here for you! 💜 Remember, it's okay to feel sad. I'll hold your hand until you smile again! ☀️";
    if (lower.includes("happy") || lower.includes("good")) return "Yaaay! That makes me hop with joy! 🐰 Your happiness is my favorite thing! 🌟";
    if (lower.includes("love") || lower.includes("cute")) return "Love is the most powerful magic! You deserve all the love in the universe! 💕";
    return randoms[Math.floor(Math.random() * randoms.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setChat(prev => [...prev, userMsg]);
    setTimeout(() => setChat(prev => [...prev, { role: "bot", text: getAIResponse(input) }]), 700);
    setInput("");
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury">The Healing Sanctuary 🐰</h2>
      <div className="game-window">
        <AnimatePresence mode="wait">
          {mode === "main" && (
            <motion.div key="main" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
              <p className="text-elegant">Choose a calming activity to soothe your soul.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                <button className="btn-luxury" onClick={() => setMode("match")}>🎮 Matching</button>
                <button className="btn-luxury" onClick={() => setMode("puzzle")}>🧩 Puzzle</button>
                <button className="btn-luxury" onClick={() => setMode("bubble")}>🫧 Bubble Pop</button>
                <button className="btn-luxury" onClick={() => setMode("chat")}>💬 Bunny Chat</button>
              </div>
              <div style={{ marginTop: '40px', fontSize: '1.5rem', fontWeight: 'bold', color: '#a855f7' }}>Your Soul Score: {score} ✨</div>
              <motion.button className="btn-luxury" onClick={onNext} style={{ marginTop: '30px', backgroundColor: '#fdf2f8' }}>Continue Journey ✨</motion.button>
            </motion.div>
          )}
          {mode === "match" && <MatchingGame score={score} setScore={setScore} onBack={() => setMode("main")} />}
          {mode === "puzzle" && <PuzzleGame score={score} setScore={setScore} onBack={() => setMode("main")} />}
          {mode === "bubble" && <BubbleGame score={score} setScore={setScore} onBack={() => setMode("main")} />}
          {mode === "chat" && (
            <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
              <div className="chat-container">
                {chat.map((m, i) => <div key={i} className={`chat-msg ${m.role === 'bot' ? 'msg-bot' : 'msg-user'}`}>{m.text}</div>)}
              </div>
              <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                <input style={{ flex: 1, padding: '12px', borderRadius: '20px', border: '1px solid #ddd', outline: 'none' }} value={input} onChange={e => setInput(e.target.value)} placeholder="Tell me everything..." />
                <button className="btn-luxury" onClick={sendMessage} style={{ padding: '10px 20px' }}>Send 💌</button>
              </div>
              <button className="btn-luxury" onClick={() => setMode("main")} style={{ marginTop: '20px', width: '100%' }}>Back to Hub 💜</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function MatchingGame({ score, setScore, onBack }) {
  const [cards] = useState(['💜', '💜', '✨', '✨', '🌸', '🌸', '🌙', '🌙'].sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [shake, setShake] = useState(false);
  const [win, setWin] = useState(false);

  const handleFlip = (i) => {
    if (flipped.length === 2 || flipped.includes(i) || solved.includes(i)) return;
    const newFlipped = [...flipped, i];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        const newSolved = [...solved, ...newFlipped];
        setSolved(newSolved);
        setScore(s => s + 20);
        setFlipped([]);
        if (newSolved.length === cards.length) setWin(true);
      } else {
        setShake(true);
        setTimeout(() => { setFlipped([]); setShake(false); }, 800);
      }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={shake ? { opacity: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
      <p className="text-elegant">Find the matching pairs of love!</p>
      <div className="game-grid">
        {cards.map((emoji, i) => (
          <div key={i} className={`game-card ${solved.includes(i) ? 'matched' : ''}`} onClick={() => handleFlip(i)}>
            {(flipped.includes(i) || solved.includes(i)) ? emoji : '?'}
          </div>
        ))}
      </div>
      {win && <><Confetti /><SuccessOverlay message="You matched all the love! 🌸" onClear={() => setWin(false)} onBackToHub={onBack} /></>}
      {!win && <button className="btn-luxury" onClick={onBack} style={{ marginTop: '30px' }}>Back to Hub 💜</button>}
    </motion.div>
  );
}

function PuzzleGame({ score, setScore, onBack }) {
  const [current, setCurrent] = useState(1);
  const [shake, setShake] = useState(false);
  const [win, setWin] = useState(false);
  const nums = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].sort(() => Math.random() - 0.5);
  const handlePress = (n) => {
    if (n === current.toString()) {
      if (current === 9) { setWin(true); setScore(s => s + 50); } else { setCurrent(c => c + 1); setScore(s => s + 10); }
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={shake ? { opacity: 1, x: [-10, 10, -10, 10, 0] } : { opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
      <div style={{ paddingBottom: '1rem' }}><p className="text-elegant">Click the numbers in order (1 to 9)!</p></div>
      <div className="puzzle-grid">
        {nums.map((n, i) => (
          <div key={i} className={`puzzle-piece ${parseInt(n) < current ? 'correct' : ''}`} onClick={() => handlePress(n)}>{n}</div>
        ))}
      </div>
      {win && <><Confetti /><SuccessOverlay message="Puzzle Solved! You're a genius! 🌟" onClear={() => setWin(false)} onBackToHub={onBack} /></>}
      {!win && <button className="btn-luxury" onClick={onBack} style={{ marginTop: '30px' }}>Back to Hub 💜</button>}
    </motion.div>
  );
}

function BubbleGame({ score, setScore, onBack }) {
  const [bubbles, setBubbles] = useState([...Array(12).keys()].map(() => ({
    id: Math.random(), x: Math.random() * 80 + 10, y: Math.random() * 70 + 10, color: ['#FFC0CB', '#E0BBE4', '#BFFCC6', '#B2E2F2'][Math.floor(Math.random() * 4)]
  })));
  const [splashes, setSplashes] = useState([]);

  const pop = (id, x, y) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(s => s + 10);
    const splashId = Math.random();
    setSplashes(prev => [...prev, { id: splashId, x, y }]);
    setTimeout(() => setSplashes(prev => prev.filter(s => s.id !== splashId)), 400);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
      <p className="text-elegant">Pop the bubbles of stress away!</p>
      <div className="bubble-area">
        {bubbles.map(b => (
          <motion.div key={b.id} initial={{ scale: 0 }} animate={{ scale: 1 }} whileTap={{ scale: 0.8 }} className="bubble" onClick={(e) => pop(b.id, b.x, b.y)} style={{ left: `${b.x}%`, top: `${b.y}%`, width: '50px', height: '50px', background: b.color }}>💜</motion.div>
        ))}
        {splashes.map(s => (<div key={s.id} className="bubble-pop-effect" style={{ left: `${s.x}%`, top: `${s.y}%`, width: '50px', height: '50px', marginLeft: '-25px', marginTop: '-25px' }} />))}
      </div>
      {bubbles.length === 0 && <><Confetti /><SuccessOverlay message="All stress popped! You're peaceful now 🫧" onClear={() => setBubbles([...Array(12).keys()].map(() => ({ id: Math.random(), x: Math.random() * 80 + 10, y: Math.random() * 70 + 10, color: ['#FFC0CB', '#E0BBE4', '#BFFCC6', '#B2E2F2'][Math.floor(Math.random() * 4)] })))} onBackToHub={onBack} /></>}
      {bubbles.length > 0 && <button className="btn-luxury" onClick={onBack} style={{ marginTop: '30px' }}>Back to Hub 💜</button>}
    </motion.div>
  );
}

function Screen4({ onNext }) {
  const [open, setOpen] = useState({});
  const toggle = (i) => setOpen((p) => ({ ...p, [i]: !p[i] }));
  const FUNNY_BOXES = [
    { emoji: "🌸", revealed: "East ho ya west,\nMiss G is the best! 👑" },
    { emoji: "😊", revealed: "Aik tha raja\nAik thi raani 😂" },
    { emoji: "💜", revealed: "Cast alag thi\nAmmi nai maani 🤣" },
  ];

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury">Little Whispers 🌸</h2>
      <div className="float-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', maxWidth: '800px', marginBottom: '3rem' }}>
        {FUNNY_BOXES.map((box, i) => (
          <motion.div key={i} className="float-card" onClick={() => toggle(i)} style={{ background: 'rgba(255,255,255,0.6)', border: '1px solid white', borderRadius: '20px', padding: '1.5rem', cursor: 'pointer', width: '220px', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }} whileHover={{ scale: 1.05 }}>
            <AnimatePresence mode="wait">
              {open[i] ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ whiteSpace: "pre-line", fontWeight: '400' }}>{box.revealed}</motion.span>
              ) : (
                <span style={{ fontSize: "2rem" }}>{box.emoji}</span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <motion.button className="btn-luxury" onClick={onNext}>A Final Message 💌</motion.button>
    </motion.div>
  );
}

function Screen5({ onNext }) {
  const [opened, setOpened] = useState(false);
  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury">A Private Note 🌸</h2>
      <motion.div className="glass-card" style={{ cursor: "pointer" }} onClick={() => setOpened(true)} whileHover={{ scale: 1.02 }}>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div key="closed" exit={{ opacity: 0, scale: 0.9 }} style={{ textAlign: 'center' }}>
              <span style={{ fontSize: "4rem", display: "block", marginBottom: "1rem" }}>💌</span>
              <p className="text-elegant">Tap to unveil the heart</p>
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-elegant" style={{ color: "#4a4a6a", fontSize: "1rem", textAlign: 'center' }}>
                I just wanted to tell you something...<br /><br />
                Aap waqayi bohat special hain. Sirf alfaz ki had tak nahi, balkay aapki shaksiyat, aapka andaaz aur aapki woh muskurahat jo har cheez ko roshan kar deti hai — yeh sab waqayi extraordinary hai.<br /><br />
                I hope today reminds you how wonderful you are. 💜
              </p>
              <motion.button className="btn-luxury" onClick={onNext} style={{ width: "100%", marginTop: "2rem" }}>The Final Verse ✨</motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function Screen6({ onNext }) {
  const [opened, setOpened] = useState(false);
  const POEM = `Aap aik phool hain iss bageecha-e-zindagi ka,
Jis ki khushboo se roshan hai har rasta mera.

Aapki hansi ek dhoop hai sardiyoun mein,
Jo dil ko garam rakhti hai, khamoshi mein bhi.

Aapke hone se laga hai — duniya kuch khaas hai,
Har subah khubsoorat hai, jab aapka khayal aas pas hai.

Aapka qahqaha, aapki aankhen, aapka andaaz —
Sab kuch aik si cheez kehta hai: aap hain khaas.

Toh jab bhi udaas hon, yeh yaad rakhna —
Koi hai jo sochta hai aap sirf extraordinary hain.

"Sukun ki talash mein nikle thay,
Aur aapki muskurahat pe aa kar ruk gaye." 🌸

Hamesha khush rahein 🌸`;

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PastelBackground />
      <h2 className="heading-luxury" style={{ marginBottom: '2rem' }}>The Eternal Letter 💌</h2>
      <div className="letter-container" onClick={() => setOpened(true)} style={{ cursor: opened ? "default" : "pointer" }}>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div key="closed" exit={{ opacity: 0 }} style={{ padding: '5rem 2rem', textAlign: 'center' }}>
              <span style={{ fontSize: "4rem", display: "block", marginBottom: "1rem" }}>✉️</span>
              <p style={{ fontWeight: "600", color: "#1a0b2e", letterSpacing: '2px', fontSize: '1rem' }}>TAP TO OPEN</p>
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="letter-content"><p style={{ whiteSpace: "pre-line", color: "#1a0b2e", fontWeight: '400' }}>{POEM}</p></div>
              <div className="letter-footer">
                <motion.button className="btn-luxury" onClick={onNext} style={{ backgroundColor: "#1a0b2e", color: "#fff", width: '100%', maxWidth: '280px' }}>One last thing... 💜</motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Screen7({ onRestart }) {
  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PastelBackground />
      <motion.span className="final-heart-glow" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}>💜</motion.span>
      <motion.h1 className="heading-luxury" initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.5 }}>Aap hamesha <br />special rahengi.</motion.h1>
      <motion.p className="text-elegant" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} style={{ maxWidth: 550 }}>Zindagi jahan bhi le jaye, yeh lamha sirf aapke liye tha. Hamesha chamakti rahein, hamesha muskurati rahein — kyunki aapke hone se yeh duniya aur bhi haseen hai. 🌸</motion.p>
      <div style={{ fontSize: "2rem", marginTop: "2rem" }}>
        {["💜", "🌸", "✨", "💫", "🩷"].map((e, i) => (
          <motion.span key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.2 }}>{e}</motion.span>
        ))}
      </div>
      
      <motion.button 
        onClick={onRestart}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{ 
          position: 'fixed', bottom: '30px', right: '30px', padding: '10px 20px', borderRadius: '100px', 
          border: '1px solid rgba(168, 85, 247, 0.4)', background: 'rgba(255, 255, 255, 0.6)', 
          backdropFilter: 'blur(10px)', color: '#6b46c1', fontSize: '0.7rem', cursor: 'pointer', 
          fontFamily: 'Poppins', letterSpacing: '1px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
        }}
      >
        Restart Journey 🔄
      </motion.button>
    </motion.div>
  );
}

export default function WorldClassLuxuryLovePage() {
  const [screen, setScreen] = useState(-1); 
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio(AUDIO_FILE_NAME));

  const startMusic = () => {
    audioRef.current.loop = true;
    audioRef.current.currentTime = MUSIC_START_TIME; 
    audioRef.current.play().catch(err => console.log("Playback failed. Check file in public folder:", err));
    setIsPlaying(true);
  };

  const toggleMusic = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <style>{styles}</style>
      
      {screen !== -1 && (
        <div className="music-ctrl">
          <button className="music-btn" onClick={toggleMusic}>{isPlaying ? "⏸️" : "▶️"}</button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {screen === -1 && <PasswordScreen key="pass" onUnlock={() => setScreen(0)} onStartMusic={startMusic} />}
        {screen === 0 && <Screen0 key="s0" onNext={() => setScreen(1)} />}
        {screen === 1 && <Screen1 key="s1" onNext={() => setScreen(2)} />}
        {screen === 2 && <Screen2 key="s2" onNext={() => setScreen(3)} />}
        {screen === 3 && <Screen3 key="s3" onNext={() => setScreen(3.5)} />}
        {screen === 3.5 && <HealingSanctuary key="s3.5" onNext={() => setScreen(4)} />}
        {screen === 4 && <Screen4 key="s4" onNext={() => setScreen(5)} />}
        {screen === 5 && <Screen5 key="s5" onNext={() => setScreen(6)} />}
        {screen === 6 && <Screen6 key="s6" onNext={() => setScreen(7)} />}
        {screen === 7 && <Screen7 key="s7" onRestart={() => setScreen(-1)} />}
      </AnimatePresence>
    </>
  );
}
