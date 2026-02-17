import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/chat');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="landing">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-brand">
          <span className="nav-logo">🧭</span>
          <span className="nav-title">PolicyPilot</span>
        </div>
        <div className="nav-actions">
          {isAuthenticated ? (
            <button className="nav-btn nav-btn-primary" onClick={() => navigate('/chat')}>
              Go to Dashboard
            </button>
          ) : (
            <>
              <button className="nav-btn nav-btn-ghost" onClick={() => navigate('/auth')}>
                Log In
              </button>
              <button className="nav-btn nav-btn-primary" onClick={() => navigate('/auth')}>
                Get Started
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Your AI Policy Navigator</div>
          <h1 className="hero-title">
            Cut Through Policy Complexity <br />
            <span className="hero-highlight">In Seconds, Not Hours</span>
          </h1>
          <p className="hero-subtitle">
            Stop drowning in dense policy documents. PolicyPilot uses advanced AI to help you 
            instantly understand insurance policies, employment handbooks, legal agreements, 
            and compliance documents — ask questions in plain English, get clear answers.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>
              Try It Free →
            </button>
            <a href="#how-it-works" className="btn btn-outline btn-lg">
              See How It Works
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">📄</span>
              <span className="hero-stat-label">Any PDF Document</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">💡</span>
              <span className="hero-stat-label">Plain English Answers</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">🔒</span>
              <span className="hero-stat-label">Private & Secure</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-mockup">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span></span><span></span><span></span>
              </div>
              <span className="mockup-title">PolicyPilot</span>
            </div>
            <div className="mockup-body">
              <div className="mockup-msg mockup-msg-user">
                Does my health insurance cover physical therapy?
              </div>
              <div className="mockup-msg mockup-msg-bot">
                <div className="mockup-bot-icon">🧭</div>
                <div>Yes! According to your policy (Section 5.2), physical therapy is covered up to 30 sessions per year with a $25 copay per visit, after meeting your deductible...</div>
              </div>
              <div className="mockup-msg mockup-msg-user">
                What's my deductible again?
              </div>
              <div className="mockup-msg mockup-msg-bot">
                <div className="mockup-bot-icon">🧭</div>
                <div>Your annual deductible is $1,500 for individual coverage. Per Section 3.1, once met, most services are covered at 80%...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">The Problem</span>
            <h2 className="section-title">Policy Documents Are a Nightmare</h2>
            <p className="section-subtitle">
              The average insurance policy is 40+ pages of dense legal jargon. 
              Most people never read them — until something goes wrong.
            </p>
          </div>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-icon">😵</div>
              <h3>Overwhelming Length</h3>
              <p>HR handbooks, insurance policies, and legal contracts often exceed 50+ pages of complex text that nobody has time to read.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">🤯</div>
              <h3>Legal Jargon</h3>
              <p>Filled with terms like "subrogation," "force majeure," and "indemnification" that require a law degree to understand.</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">⏰</div>
              <h3>Time-Consuming</h3>
              <p>Finding specific information means ctrl+F through endless pages, often missing critical details buried in subsections.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">How It Works</span>
            <h2 className="section-title">From Confusion to Clarity in 3 Steps</h2>
            <p className="section-subtitle">
              PolicyPilot transforms any policy document into an interactive knowledge base you can actually talk to.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">📤</div>
              <h3>Upload Your Document</h3>
              <p>Drop any PDF — insurance policy, employee handbook, lease agreement, terms of service. We handle the rest.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">💬</div>
              <h3>Ask Your Question</h3>
              <p>Type naturally: "Am I covered for water damage?" or "How much notice do I need to give before quitting?"</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">✅</div>
              <h3>Get Real Answers</h3>
              <p>Receive clear, cited answers pointing to exact sections — no hallucinations, just facts from your document.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="use-cases">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Use Cases</span>
            <h2 className="section-title">Built for Real-World Policy Questions</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>Health Insurance</h3>
              <p>"Is this procedure covered?" "What's my out-of-pocket max?" "Do I need pre-authorization for an MRI?"</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Home & Auto Insurance</h3>
              <p>"Does my policy cover flood damage?" "What's my collision deductible?" "Am I covered if I rent my car out?"</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👔</div>
              <h3>Employee Handbooks</h3>
              <p>"How many sick days do I get?" "What's the parental leave policy?" "Can I work remotely?"</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏢</div>
              <h3>Lease Agreements</h3>
              <p>"Can I sublease?" "What's the penalty for breaking my lease early?" "Who pays for repairs?"</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Terms of Service</h3>
              <p>"Can they use my data for advertising?" "How do I cancel my subscription?" "What are my rights?"</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚖️</div>
              <h3>Legal Contracts</h3>
              <p>"What happens if I breach?" "Is there an arbitration clause?" "What are the termination conditions?"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why PolicyPilot */}
      <section className="features">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Why PolicyPilot</span>
            <h2 className="section-title">AI That Respects Your Documents</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Grounded Responses</h3>
              <p>Every answer is tied directly to your document. No making things up — if it's not in the policy, we'll tell you.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Source Citations</h3>
              <p>See exactly which section, paragraph, or clause the answer came from. Verify anything in seconds.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>Context-Aware</h3>
              <p>Ask follow-up questions naturally. PolicyPilot remembers the conversation and connects related information.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3>Private & Secure</h3>
              <p>Your documents stay yours. We don't train on your data or share it. Enterprise-grade security.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Get answers in seconds, not hours. No more scrolling through pages or waiting for customer support.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Plain Language</h3>
              <p>We translate legalese into everyday English. Finally understand what you actually agreed to.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-stack">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Under The Hood</span>
            <h2 className="section-title">Powered by Modern AI</h2>
          </div>
          <div className="stack-grid">
            <div className="stack-category">
              <h4>Intelligence</h4>
              <div className="stack-items">
                <span className="stack-chip">RAG Architecture</span>
                <span className="stack-chip">Semantic Search</span>
                <span className="stack-chip">LLM Reasoning</span>
              </div>
            </div>
            <div className="stack-category">
              <h4>Accuracy</h4>
              <div className="stack-items">
                <span className="stack-chip">Document Grounding</span>
                <span className="stack-chip">Citation Linking</span>
                <span className="stack-chip">Hallucination Prevention</span>
              </div>
            </div>
            <div className="stack-category">
              <h4>Speed</h4>
              <div className="stack-items">
                <span className="stack-chip">Vector Indexing</span>
                <span className="stack-chip">Optimized Retrieval</span>
                <span className="stack-chip">Streaming Responses</span>
              </div>
            </div>
            <div className="stack-category">
              <h4>Security</h4>
              <div className="stack-items">
                <span className="stack-chip">End-to-End Encryption</span>
                <span className="stack-chip">User Isolation</span>
                <span className="stack-chip">No Data Training</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-content">
            <h2>Stop Guessing. Start Knowing.</h2>
            <p>Upload your first policy document and get answers in under 60 seconds.</p>
            <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>
              Try PolicyPilot Free →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="nav-logo">🧭</span>
              <span className="nav-title">PolicyPilot</span>
              <p className="footer-desc">Your AI-powered guide through the policy maze.</p>
            </div>
            <div className="footer-meta">
              <p>Built with care for people who don't speak legalese</p>
              <p className="footer-copy">&copy; {new Date().getFullYear()} PolicyPilot. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
