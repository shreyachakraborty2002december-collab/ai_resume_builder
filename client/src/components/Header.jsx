import { FileText, Sparkles, Zap } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      {/* Ambient top glow */}
      <div className="header-glow" />

      <div className="header-inner">
        {/* Brand */}
        <div className="header-brand">
          <div className="header-logo">
            <FileText size={22} />
          </div>
          <div className="header-brand-text">
            <h1 className="header-title">
              Resume<span className="header-title-accent">AI</span>
            </h1>
            <p className="header-tagline">Smart Resume Builder</p>
          </div>
        </div>

        {/* Right badges */}
        <div className="header-actions">
          <div className="header-badge">
            <Zap size={12} />
            <span>AI-Powered</span>
          </div>
          <div className="header-badge header-badge-outline">
            <Sparkles size={12} />
            <span>ATS-Optimized</span>
          </div>
        </div>
      </div>

      {/* Bottom separator line */}
      <div className="header-separator" />
    </header>
  );
}
