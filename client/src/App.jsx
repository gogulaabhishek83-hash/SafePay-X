
import { useState } from "react";
import { languages, getTranslation } from "./languages";
import "./App.css";

const scenarios = [
  {
    title: "The Fake Prize",
    message: "Congratulations! You won ₹50,000. Pay ₹499 processing fee to claim your prize.",
    options: ["Pay the processing fee", "Verify the offer independently", "Share bank details"],
    correct: 1,
    reason: "Unexpected prizes and advance-fee requests are common warning signs. Verify through an official source."
  },
  {
    title: "The UPI Collect Trap",
    message: "You have received a payment request. Enter your UPI PIN to receive money.",
    options: ["Enter UPI PIN", "Approve the request", "Reject and verify"],
    correct: 2,
    reason: "A UPI PIN is used to authorize payments, not to receive money. Never approve an unexpected collect request."
  },
  {
    title: "The KYC Warning",
    message: "URGENT! Your bank account will be blocked today. Click this unknown link to update KYC.",
    options: ["Click the link", "Open the official bank app", "Share OTP"],
    correct: 1,
    reason: "Urgency and unknown links are warning signs. Check account notices through the official bank app or website."
  },
  {
    title: "The QR Code Scam",
    message: "Scan this QR code and enter your UPI PIN to receive your refund.",
    options: ["Scan and enter PIN", "Ask for cash", "Verify refund through the official channel"],
    correct: 2,
    reason: "Scanning a QR code and entering a UPI PIN can authorize a payment. Verify refunds independently."
  }
];

const navItems = [
  { id: "overview", icon: "◈", label: "Overview" },
  { id: "analyzer", icon: "⌕", label: "Scam DNA" },
  { id: "replay", icon: "◎", label: "Attack Replay" },
  { id: "lab", icon: "⬡", label: "Simulation Lab" },
  { id: "passport", icon: "✧", label: "Safety Passport" },
  { id: "easy", icon: "◉", label: "Easy Mode" }
];

function analyzeMessage(message) {
  const rules = [
    { words: ["urgent", "immediately", "today", "blocked", "expire", "last chance"], label: "Urgency pressure", points: 22 },
    { words: ["winner", "won", "prize", "reward", "lottery", "cashback"], label: "Unexpected reward", points: 22 },
    { words: ["otp", "pin", "password", "cvv", "share your details"], label: "Sensitive information request", points: 30 },
    { words: ["click", "link", "verify", "kyc", "update account"], label: "Verification link request", points: 16 },
    { words: ["pay", "fee", "processing charge", "collect request", "scan qr"], label: "Payment-related request", points: 22 },
    { words: ["suspended", "blocked", "arrest", "penalty", "fine"], label: "Threat or fear tactic", points: 22 }
  ];

  const lower = message.toLowerCase();
  const found = rules.filter(rule =>
    rule.words.some(word => lower.includes(word))
  );

  const score = Math.min(
    99,
    found.reduce((sum, item) => sum + item.points, 0)
  );

  return {
    score,
    indicators: found.map(item => item.label),
    level: score >= 60 ? "High" : score >= 25 ? "Medium" : "Low"
  };
}

export default function App() {
  const [page, setPage] = useState("overview");
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Easy Mode language settings
  const [language, setLanguage] = useState("en");

  const t = (key) => getTranslation(language, key);

  const current = scenarios[scenarioIndex];
  const progress = Math.round(
    (completed.length / scenarios.length) * 100
  );

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      alert("Voice guidance is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    const voiceLanguages = {
      en: "en-IN",
      te: "te-IN",
      hi: "hi-IN",
      ta: "ta-IN",
      kn: "kn-IN",
      ml: "ml-IN",
      mr: "mr-IN",
      bn: "bn-IN",
      gu: "gu-IN",
      pa: "pa-IN",
      ur: "ur-IN"
    };

    speech.lang = voiceLanguages[language] || language;
    window.speechSynthesis.speak(speech);
  }

  function submitAnalysis() {
    if (!message.trim()) return;
    setAnalysis(analyzeMessage(message));
  }

  function chooseAnswer(index) {
    if (answer !== null) return;

    setAnswer(index);

    if (index === current.correct) {
      setScore(previous => previous + 1);
    }

    setCompleted(previous =>
      previous.includes(scenarioIndex)
        ? previous
        : [...previous, scenarioIndex]
    );
  }

  function nextScenario() {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex(previous => previous + 1);
      setAnswer(null);
    } else {
      setShowResult(true);
    }
  }

  function restartLab() {
    setScenarioIndex(0);
    setAnswer(null);
    setScore(0);
    setCompleted([]);
    setShowResult(false);
  }

  function navigate(id) {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">S<span>X</span></div>
          <div>
            <h2>SafePay <span>X</span></h2>
            <small>FRAUD INTELLIGENCE</small>
          </div>
        </div>

        <div className="side-label">WORKSPACE</div>

        <nav>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => navigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {page === item.id && (
                <span className="nav-indicator" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="shield-art">⬡</div>
          <h3>Think before you pay.</h3>
          <p>
            Build smarter digital payment habits,
            one simulation at a time.
          </p>
          <span className="secure-tag">
            ● LEARNING MODE ACTIVE
          </span>
        </div>

        <div className="side-footer">SAFEPAY X · 2026</div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-area">

        <header className="topbar">
          <div className="breadcrumb">
            SafePay X <span>/</span>{" "}
            {navItems.find(item => item.id === page)?.label}
          </div>

          <div className="topbar-right">
            <span className="simulation-label">
              <span /> SIMULATION ENVIRONMENT
            </span>
            <div className="avatar">U</div>
          </div>
        </header>

        <div className="page-content">

          {/* OVERVIEW */}

          {page === "overview" && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow">
                    YOUR DIGITAL SAFETY COMMAND CENTER
                  </div>
                  <h1>Stay one step <span>ahead.</span></h1>
                  <p>
                    Understand scam tactics. Practice safe decisions.
                    Protect your digital future.
                  </p>
                </div>
                <div className="live-status">
                  <span /> SYSTEM ACTIVE
                </div>
              </section>

              <section className="hero-panel">
                <div className="hero-copy">
                  <div className="hero-chip">
                    ✦ INTELLIGENT FRAUD AWARENESS
                  </div>

                  <h2>
                    Don't just detect scams.<br />
                    <span>Understand the psychology.</span>
                  </h2>

                  <p>
                    Explore suspicious patterns, replay scam techniques
                    and train yourself to make safer payment decisions.
                  </p>

                  <button
                    className="primary-btn"
                    onClick={() => navigate("analyzer")}
                  >
                    Explore Scam DNA <span>→</span>
                  </button>
                </div>

                <div className="hero-visual">
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                  <div className="core-shield">⬡</div>
                  <div className="orbit-dot dot-one" />
                  <div className="orbit-dot dot-two" />
                  <div className="orbit-dot dot-three" />
                  <div className="visual-caption">
                    PROTECTION INTELLIGENCE
                  </div>
                </div>
              </section>

              <div className="section-heading">
                <div>
                  <h2>Intelligence overview</h2>
                  <p>Your SafePay learning workspace</p>
                </div>
                <span className="updated-tag">DEMO DATA</span>
              </div>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>SCAM PATTERNS</span>
                    <span className="stat-symbol purple">◈</span>
                  </div>
                  <strong>06</strong>
                  <small>Detection indicators</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>SCENARIOS</span>
                    <span className="stat-symbol blue">⬡</span>
                  </div>
                  <strong>04</strong>
                  <small>Interactive challenges</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>YOUR SCORE</span>
                    <span className="stat-symbol green">✧</span>
                  </div>
                  <strong>{score}/4</strong>
                  <small>Correct simulation answers</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>LEARNING PROGRESS</span>
                    <span className="stat-symbol orange">↗</span>
                  </div>
                  <strong>{progress}%</strong>
                  <small>Scenarios completed</small>
                </div>
              </section>

              <section className="lower-grid">
                <div className="content-card">
                  <div className="card-heading">
                    <div>
                      <h3>Explore your toolkit</h3>
                      <p>Choose an intelligence module</p>
                    </div>
                    <span>↗</span>
                  </div>

                  <div className="tool-list">
                    <button onClick={() => navigate("analyzer")}>
                      <span className="tool-icon purple-bg">⌕</span>
                      <span>
                        <b>Scam DNA Analyzer</b>
                        <small>Inspect suspicious messages</small>
                      </span>
                      <span className="arrow">→</span>
                    </button>

                    <button onClick={() => navigate("replay")}>
                      <span className="tool-icon blue-bg">◎</span>
                      <span>
                        <b>Attack Replay</b>
                        <small>Understand scam techniques</small>
                      </span>
                      <span className="arrow">→</span>
                    </button>

                    <button onClick={() => navigate("lab")}>
                      <span className="tool-icon green-bg">⬡</span>
                      <span>
                        <b>Simulation Lab</b>
                        <small>Practice safer decisions</small>
                      </span>
                      <span className="arrow">→</span>
                    </button>

                    <button onClick={() => navigate("easy")}>
                      <span className="tool-icon orange-bg">◉</span>
                      <span>
                        <b>Easy Mode</b>
                        <small>Simple multilingual guidance</small>
                      </span>
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>

                <div className="content-card safety-card">
                  <div className="card-heading">
                    <div>
                      <h3>Safety principle</h3>
                      <p>Remember this every time</p>
                    </div>
                    <span>✦</span>
                  </div>

                  <div className="principle-icon">◈</div>

                  <h2>
                    Pause. Verify.<br />
                    <span>Then proceed.</span>
                  </h2>

                  <p>
                    Never share your OTP, UPI PIN or passwords with anyone.
                    Verify unexpected requests using official channels.
                  </p>

                  <button
                    className="text-btn"
                    onClick={() => navigate("passport")}
                  >
                    View safety passport →
                  </button>
                </div>
              </section>
            </>
          )}

          {/* SCAM DNA ANALYZER */}

          {page === "analyzer" && (
            <section className="module-page">

              <div className="eyebrow">
                MESSAGE INTELLIGENCE / MODULE 01
              </div>

              <h1>Scam <span>DNA.</span></h1>

              <p className="module-intro">
                Uncover suspicious patterns hidden inside digital messages.
              </p>

              <div className="analyzer-layout">

                <div className="content-card analyzer-input">
                  <div className="card-heading">
                    <div>
                      <h3>Message inspection</h3>
                      <p>Use synthetic or suspicious sample text</p>
                    </div>
                    <span>⌕</span>
                  </div>

                  <label>MESSAGE CONTENT</label>

                  <textarea
                    value={message}
                    onChange={e => {
                      setMessage(e.target.value);
                      setAnalysis(null);
                    }}
                    placeholder="Paste a suspicious message here..."
                  />

                  <div className="input-foot">
                    <span>{message.length} characters</span>
                    <span>LOCAL ANALYSIS</span>
                  </div>

                  <button
                    className="primary-btn full-btn"
                    onClick={submitAnalysis}
                  >
                    Analyze message <span>→</span>
                  </button>

                  <div className="sample-row">
                    <span>TRY SAMPLE:</span>

                    <button onClick={() => {
                      setMessage(
                        "URGENT! Your bank account will be blocked today. Click this unknown link to update KYC and share your OTP."
                      );
                      setAnalysis(null);
                    }}>
                      Bank alert
                    </button>

                    <button onClick={() => {
                      setMessage(
                        "Congratulations! You won a prize. Pay a processing fee to claim your reward."
                      );
                      setAnalysis(null);
                    }}>
                      Prize message
                    </button>
                  </div>
                </div>

                <div className="content-card results-card">
                  <div className="card-heading">
                    <div>
                      <h3>Intelligence report</h3>
                      <p>Pattern-based assessment</p>
                    </div>
                    <span>◈</span>
                  </div>

                  {analysis ? (
                    <>
                      <div className="risk-score">
                        <div>
                          <strong>{analysis.score}</strong>
                          <small>/ 100 RISK INDICATOR</small>
                        </div>

                        <span className={`risk-level ${analysis.level.toLowerCase()}`}>
                          {analysis.level} RISK
                        </span>
                      </div>

                      <div className="risk-track">
                        <div style={{ width: `${analysis.score}%` }} />
                      </div>

                      <h4>DETECTED WARNING SIGNS</h4>

                      {analysis.indicators.length ? (
                        analysis.indicators.map(item => (
                          <div className="indicator" key={item}>
                            <span>!</span>{item}
                          </div>
                        ))
                      ) : (
                        <p className="empty-result">
                          No listed warning patterns were detected.
                          This does not prove that the message is safe.
                        </p>
                      )}

                      <div className="recommendation">
                        <b>RECOMMENDED ACTION</b>
                        <p>
                          Do not click unknown links or share sensitive
                          information. Verify the request through an
                          independently accessed official channel.
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="empty-state">
                      <div>⌕</div>
                      <h3>Awaiting inspection</h3>
                      <p>
                        Your analysis report will appear here after
                        you submit a message.
                      </p>
                    </div>
                  )}

                  <div className="disclaimer">
                    This is a local rule-based demonstration, not a
                    verified fraud detector. A low score does not mean
                    a message is safe.
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ATTACK REPLAY */}

          {page === "replay" && (
            <section className="module-page">

              <div className="eyebrow">
                THREAT EDUCATION / MODULE 02
              </div>

              <h1>Attack <span>Replay.</span></h1>

              <p className="module-intro">
                See how common scam tactics try to influence decisions.
              </p>

              <div className="content-card replay-card">

                <div className="card-heading">
                  <div>
                    <h3>Anatomy of a payment scam</h3>
                    <p>Illustrative educational sequence</p>
                  </div>
                  <span>◎</span>
                </div>

                <div className="replay-timeline">
                  {[
                    ["01", "THE HOOK", "A surprising prize, warning or unexpected opportunity grabs attention.", "A message creates curiosity or fear.", "orange"],
                    ["02", "THE PRESSURE", "Urgent language discourages the user from thinking carefully.", "The sender demands immediate action.", "purple"],
                    ["03", "THE TRAP", "A link, QR code or payment request asks the user to take a risky action.", "The request may seek money or sensitive information.", "red"],
                    ["04", "THE SAFE RESPONSE", "Pause, reject unexpected requests and verify independently.", "Use official apps and trusted contact channels.", "green"]
                  ].map(step => (
                    <div className="timeline-step" key={step[0]}>
                      <div className={`timeline-number ${step[4]}`}>
                        {step[0]}
                      </div>

                      <div className="timeline-content">
                        <span>STAGE {step[0]}</span>
                        <h3>{step[1]}</h3>
                        <p>{step[2]}</p>
                        <small>{step[3]}</small>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="replay-note">
                  KEY INSIGHT: Scams often combine emotional pressure
                  with a request for money or sensitive information.
                  Breaking the sequence by pausing and verifying
                  can help prevent harm.
                </div>
              </div>
            </section>
          )}

          {/* SIMULATION LAB */}

          {page === "lab" && (
            <section className="module-page">

              <div className="eyebrow">
                EXPERIENTIAL LEARNING / MODULE 03
              </div>

              <h1>Simulation <span>Lab.</span></h1>

              <p className="module-intro">
                Train your instincts using fictional payment scenarios.
                No real money is involved.
              </p>

              <div className="lab-layout">

                <div className="content-card lab-main">

                  {!showResult ? (
                    <>
                      <div className="lab-progress">
                        <span>
                          CHALLENGE {scenarioIndex + 1} OF {scenarios.length}
                        </span>
                        <span>
                          {Math.round(
                            ((scenarioIndex + 1) / scenarios.length) * 100
                          )}% COMPLETE
                        </span>
                      </div>

                      <div className="progress-track">
                        <div style={{
                          width: `${((scenarioIndex + 1) / scenarios.length) * 100}%`
                        }} />
                      </div>

                      <div className="scenario-tag">
                        ◈ FICTIONAL SCENARIO
                      </div>

                      <h2>{current.title}</h2>

                      <div className="fake-message">
                        <span>INCOMING MESSAGE</span>
                        <p>{current.message}</p>
                      </div>

                      <h3>What is the safest action?</h3>

                      <div className="answer-options">
                        {current.options.map((option, index) => (
                          <button
                            key={option}
                            disabled={answer !== null}
                            className={`answer-option ${
                              answer === index
                                ? (index === current.correct ? "correct" : "wrong")
                                : answer !== null && index === current.correct
                                  ? "correct"
                                  : ""
                            }`}
                            onClick={() => chooseAnswer(index)}
                          >
                            <span>{String.fromCharCode(65 + index)}</span>
                            {option}
                            {answer !== null && index === current.correct && (
                              <b>✓</b>
                            )}
                          </button>
                        ))}
                      </div>

                      {answer !== null && (
                        <div className={`answer-feedback ${answer === current.correct ? "good" : "bad"}`}>
                          <b>
                            {answer === current.correct
                              ? "✓ Correct decision!"
                              : "✕ Not the safest choice."}
                          </b>

                          <p>{current.reason}</p>

                          <button
                            className="primary-btn"
                            onClick={nextScenario}
                          >
                            {scenarioIndex === scenarios.length - 1
                              ? "View results"
                              : "Next scenario"} →
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="result-screen">
                      <div className="result-medal">✧</div>
                      <div className="eyebrow">
                        SIMULATION COMPLETED
                      </div>
                      <h2>Your safety score</h2>

                      <div className="final-score">
                        {score}<span> / 4</span>
                      </div>

                      <p>
                        {score === 4
                          ? "Excellent! You made safe choices in every scenario."
                          : score >= 2
                            ? "Good effort! Review the explanations and keep practicing."
                            : "Keep learning! Recognizing warning signs improves with practice."}
                      </p>

                      <button className="primary-btn" onClick={restartLab}>
                        ↻ Try again
                      </button>
                    </div>
                  )}
                </div>

                <div className="content-card lab-sidebar">
                  <h3>Your progress</h3>

                  <div className="lab-score">
                    {score}<span>/4</span>
                  </div>

                  <p>Correct answers</p>

                  <div className="progress-track">
                    <div style={{ width: `${progress}%` }} />
                  </div>

                  <div className="mini-stat">
                    <span>Completed</span>
                    <b>{completed.length}/4</b>
                  </div>

                  <div className="mini-stat">
                    <span>Remaining</span>
                    <b>{4 - completed.length}</b>
                  </div>

                  <div className="lab-tip">
                    <span>✦ SAFETY TIP</span>
                    <p>
                      Never enter your UPI PIN to receive money.
                      A PIN authorizes payments.
                    </p>
                  </div>

                  <button className="reset-btn" onClick={restartLab}>
                    ↻ Restart simulation
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* SAFETY PASSPORT */}

          {page === "passport" && (
            <section className="module-page">

              <div className="eyebrow">
                YOUR LEARNING JOURNEY / MODULE 04
              </div>

              <h1>Safety <span>Passport.</span></h1>

              <p className="module-intro">
                Your progress toward safer digital payment habits.
              </p>

              <div className="passport-hero content-card">
                <div className="passport-emblem">✧</div>
                <div>
                  <div className="eyebrow">DIGITAL SAFETY LEARNER</div>
                  <h2>Your awareness journey</h2>
                  <p>Every safe decision builds stronger digital habits.</p>
                </div>
                <span className="passport-status">IN PROGRESS</span>
              </div>

              <div className="stats-grid passport-stats">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>SCENARIOS COMPLETED</span>
                    <span className="stat-symbol blue">⬡</span>
                  </div>
                  <strong>{completed.length}/4</strong>
                  <small>Practice challenges</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>CORRECT ANSWERS</span>
                    <span className="stat-symbol green">✓</span>
                  </div>
                  <strong>{score}</strong>
                  <small>Safe decisions</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>LEARNING PROGRESS</span>
                    <span className="stat-symbol purple">↗</span>
                  </div>
                  <strong>{progress}%</strong>
                  <small>Scenario completion</small>
                </div>
              </div>

              <div className="content-card passport-card">
                <h3>Essential safety checklist</h3>
                <p>
                  Keep these principles in mind whenever you make
                  a digital payment.
                </p>

                {[
                  "Never share OTPs, UPI PINs or passwords.",
                  "Never approve an unexpected payment request.",
                  "Verify bank messages using official channels.",
                  "Be cautious of urgent prizes, threats and unknown links.",
                  "Remember: a UPI PIN is used to authorize payments, not receive money."
                ].map((item, index) => (
                  <div className="check-item" key={index}>
                    <span>✓</span>{item}
                  </div>
                ))}
              </div>

              <button
                className="primary-btn"
                onClick={() => navigate("lab")}
              >
                Continue learning →
              </button>
            </section>
          )}

          {/* EASY MODE */}

          {page === "easy" && (
            <section className="module-page easy-mode">

              <div className="eyebrow">
                INCLUSIVE DIGITAL SAFETY / MODULE 05
              </div>

              <h1>Easy <span>Mode.</span></h1>

              <p className="module-intro">
                Digital payment safety explained in simple language
                for everyone.
              </p>

              <div className="content-card" style={{ padding: "30px" }}>

                <div className="card-heading">
                  <div>
                    <h3>Choose your language</h3>
                    <p>Learn in a language you understand.</p>
                  </div>
                  <span>◎</span>
                </div>

                <label htmlFor="language-select">
                  SELECT YOUR LANGUAGE
                </label>

                <select
                  id="language-select"
                  value={language}
                  onChange={e => setLanguage(e.target.value)}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "15px",
                    marginTop: "12px",
                    marginBottom: "25px",
                    borderRadius: "10px",
                    fontSize: "16px"
                  }}
                >
                  {languages.map(item => (
                    <option key={item.code} value={item.code}>
                      {item.native} — {item.name}
                    </option>
                  ))}
                </select>

                <div style={{
                  background: "#f5f0e8",
                  padding: "25px",
                  borderRadius: "14px",
                  marginBottom: "20px"
                }}>
                  <div className="eyebrow">
                    YOUR DIGITAL SAFETY GUIDE
                  </div>

                  <h2>{t("title")}</h2>

                  <p style={{ fontSize: "17px", lineHeight: 1.7 }}>
                    {t("subtitle")}
                  </p>

                  <h2 style={{ marginTop: "25px" }}>
                    {t("pause")}
                  </h2>

                  <p style={{ fontSize: "18px", lineHeight: 1.7 }}>
                    {t("never")}
                  </p>

                  <p style={{ fontSize: "16px", lineHeight: 1.7 }}>
                    {t("safe")}
                  </p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => speak(
                    `${t("title")}. ${t("subtitle")} ${t("pause")} ${t("never")} ${t("safe")}`
                  )}
                >
                  🔊 Listen to Safety Guidance
                </button>

                <div style={{ marginTop: "30px" }}>
                  <h3>Three golden safety rules</h3>

                  <div className="check-item">
                    <span>1</span>
                    Never share your OTP.
                  </div>

                  <div className="check-item">
                    <span>2</span>
                    Never share your UPI PIN.
                  </div>

                  <div className="check-item">
                    <span>3</span>
                    Verify before making payments.
                  </div>
                </div>

                <div className="recommendation" style={{ marginTop: "25px" }}>
                  <b>REMEMBER</b>
                  <p>
                    If someone asks you to pay money to receive money,
                    stop and verify the request.
                  </p>
                </div>

                <p style={{
                  marginTop: "25px",
                  fontSize: "13px",
                  color: "#777"
                }}>
                  English, Telugu and Hindi starter translations are
                  included. Other listed languages require translated
                  content before they can be advertised as supported.
                  Voice availability depends on the device and browser.
                </p>

              </div>
            </section>
          )}

          <footer className="main-footer">
            <span>SAFEPAY X © 2026</span>
            <span>BUILT FOR DIGITAL PAYMENT AWARENESS</span>
            <span>SIMULATION ONLY · NO REAL TRANSACTIONS</span>
          </footer>

        </div>
      </main>
    </div>
  );
}
