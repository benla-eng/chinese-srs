import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import type { HSKLevel } from '../data/dictionary';

export const Onboarding: React.FC = () => {
  const { user, updateLevel } = useAuth();
  const navigate = useNavigate();

  const selectLevel = (level: HSKLevel) => {
    if (user) {
      updateLevel(level);
      navigate('/dashboard');
    }
  };

  return (
    <div className="center-screen">
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', width: '100%', maxWidth: '500px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome, {user?.name}!</h2>
        <p className="text-muted" style={{ marginBottom: '2.5rem' }}>Select your current Chinese proficiency level so we can tailor your study queue.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="level-btn" onClick={() => selectLevel('beginner')}>
            <div className="level-title">Beginner</div>
            <div className="level-desc">HSK 1-2 • Just starting out</div>
          </button>

          <button className="level-btn" onClick={() => selectLevel('intermediate')}>
            <div className="level-title">Intermediate</div>
            <div className="level-desc">HSK 3-4 • I can hold basic conversations</div>
          </button>

          <button className="level-btn" onClick={() => selectLevel('advanced')}>
            <div className="level-title">Advanced</div>
            <div className="level-desc">HSK 5-6 • I want to master complex vocabulary</div>
          </button>
        </div>
      </div>

      <style>{`
        .level-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--surface-border);
          border-radius: 12px;
          padding: 1.25rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          color: var(--text-primary);
        }
        .level-btn:hover {
          background: rgba(99, 102, 241, 0.1);
          border-color: var(--primary-accent);
          transform: translateY(-2px);
        }
        .level-title {
          font-weight: 600;
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }
        .level-desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};
