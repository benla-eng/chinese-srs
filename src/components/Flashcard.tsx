import React, { useState, useEffect } from 'react';
import type { FlashcardData } from '../data/dictionary';
import { StrokeAnimation } from './StrokeAnimation';

import { Edit2, Sparkles } from 'lucide-react';

interface FlashcardProps {
  card: FlashcardData;
  annotation?: string;
  onEvaluate: (rating: 'again' | 'good' | 'easy') => void;
  onSaveAnnotation?: (text: string) => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({ card, annotation, onEvaluate, onSaveAnnotation }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(annotation || '');

  // Reset flip and edit state when a new card is passed
  useEffect(() => {
    setIsFlipped(false);
    setIsHovered(false);
    setIsEditingNote(false);
    setNoteText(annotation || '');
  }, [card.id, annotation]);

  const handleSaveNote = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSaveAnnotation) {
      onSaveAnnotation(noteText);
    }
    setIsEditingNote(false);
  };

  const parts = card.english.split(' / 中文：');
  const hasChineseDef = parts.length > 1;
  const englishDef = parts[0];
  const chineseDef = hasChineseDef ? parts[1] : '';

  return (
    <div className="flashcard-container">
      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={() => !isFlipped && setIsFlipped(true)}
      >
        {/* Front */}
        <div className="card-face card-front">
          <div className="hanzi">{card.hanzi}</div>
          {!isFlipped && (
            <div className="tap-hint text-muted">Tap to reveal</div>
          )}
        </div>

        {/* Back */}
        <div className="card-face card-back">
          <div className="back-content">
            <div className="pinyin">{card.pinyin}</div>
            <div className="hanzi-small">{card.hanzi}</div>

            {isFlipped && <StrokeAnimation hanzi={card.hanzi} size={100} />}

            <div className="divider"></div>

            {hasChineseDef ? (
              <div className="defs-container">
                <div className="chinese-def">{chineseDef}</div>
                <div
                  className="english-def-blur"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={(e) => { e.stopPropagation(); setIsHovered(!isHovered); }}
                >
                  <div className={`english-reveal ${isHovered ? 'visible' : ''}`}>
                    {englishDef}
                  </div>
                  {!isHovered && <span className="hover-hint">Hover or Tap to reveal English</span>}
                </div>
              </div>
            ) : (
              <div className="english">{card.english}</div>
            )}

            {card.usage && (
              <div className="usage">
                <span style={{ opacity: 0.7, fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Example:</span>
                {card.usage}
              </div>
            )}

            {/* Annotations Section */}
            <div className="annotation-section" onClick={(e) => e.stopPropagation()}>
              {isEditingNote ? (
                <div className="annotation-editor">
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add your mnemonic or note here..."
                    className="annotation-input"
                    autoFocus
                  />
                  <button className="btn-save-note" onClick={handleSaveNote}>Save Note</button>
                </div>
              ) : (
                <div className="annotation-display" onClick={() => setIsEditingNote(true)}>
                  {annotation ? (
                    <div className="annotation-content">
                      <span className="annotation-label"><Sparkles size={14} /> My Note</span>
                      <p>{annotation}</p>
                      <button className="edit-icon-btn"><Edit2 size={14} /></button>
                    </div>
                  ) : (
                    <div className="annotation-empty">
                      <Edit2 size={16} /> Add a note or mnemonic
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="eval-actions">
            <button className="eval-btn eval-again" onClick={(e) => { e.stopPropagation(); onEvaluate('again'); }}>
              Again
              <span className="eval-subtitle">Unknown</span>
            </button>
            <button className="eval-btn eval-good" onClick={(e) => { e.stopPropagation(); onEvaluate('good'); }}>
              Good
              <span className="eval-subtitle">Learning</span>
            </button>
            <button className="eval-btn eval-easy" onClick={(e) => { e.stopPropagation(); onEvaluate('easy'); }}>
              Easy
              <span className="eval-subtitle">Familiar</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .flashcard-container {
          width: 100%;
          max-width: 500px;
          height: 600px;
          perspective: 1200px;
          margin: 0 auto;
        }

        .flashcard {
          width: 100%;
          height: 100%;
          position: relative;
          transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          transform-style: preserve-3d;
          cursor: pointer;
        }

        .flashcard.flipped {
          transform: rotateY(180deg);
          cursor: default;
        }

        .card-face {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          border-radius: 24px;
          overflow: hidden;
          /* Avoid backdrop-filter on 3D elements due to rendering bugs */
          background-color: #1e2128;
          border: 1px solid var(--surface-border);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .card-front {
          justify-content: center;
          align-items: center;
        }

        .card-back {
          transform: rotateY(180deg);
          justify-content: space-between;
          padding: 2.5rem 2rem;
        }

        .hanzi {
          font-size: 8rem;
          font-weight: 500;
          line-height: 1.2;
          color: var(--text-primary);
        }

        .tap-hint {
          position: absolute;
          bottom: 2rem;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .back-content {
          text-align: center;
          flex: 1;
          overflow-y: auto;
          min-height: 0;
          padding-right: 4px;
        }

        .back-content::-webkit-scrollbar {
          width: 4px;
        }

        .back-content::-webkit-scrollbar-track {
          background: transparent;
        }

        .back-content::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 2px;
        }

        .back-content::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .pinyin {
          font-size: 2.5rem;
          color: var(--primary-accent);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .hanzi-small {
           font-size: 3.5rem;
           color: var(--text-secondary);
           margin-bottom: 1.5rem;
           opacity: 0.5;
        }

        .divider {
          height: 1px;
          background: var(--surface-border);
          width: 50px;
          margin: 1.5rem auto;
        }

        .english {
          font-size: 1.75rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }

        .defs-container {
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .chinese-def {
          font-size: 1.5rem;
          font-weight: 500;
        }

        .english-def-blur {
          position: relative;
          padding: 1rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          cursor: pointer;
          overflow: hidden;
          min-width: 80%;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: background 0.3s ease;
        }

        .english-reveal {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          filter: blur(8px);
          opacity: 0.5;
          transition: all 0.3s ease;
        }

        .english-reveal.visible {
          filter: blur(0px);
          opacity: 1;
        }

        .hover-hint {
          position: absolute;
          font-size: 0.85rem;
          color: var(--text-muted);
          pointer-events: none;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
        }

        .usage {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #e2e8f0;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 12px;
          border-left: 3px solid var(--primary-accent);
          text-align: left;
          margin-bottom: 1.5rem;
        }

        .annotation-section {
          width: 100%;
          text-align: left;
          margin-bottom: 0.5rem;
        }

        .annotation-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px dashed rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: var(--text-muted);
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .annotation-empty:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
        }

        .annotation-content {
          position: relative;
          padding: 1rem;
          background: rgba(99, 102, 241, 0.1);
          border-radius: 8px;
          border-left: 3px solid var(--primary-accent);
          cursor: pointer;
        }

        .annotation-label {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--primary-accent);
          margin-bottom: 0.5rem;
        }

        .annotation-content p {
          margin: 0;
          font-size: 1.05rem;
          line-height: 1.5;
          color: #e2e8f0;
          white-space: pre-wrap;
        }

        .edit-icon-btn {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .annotation-content:hover .edit-icon-btn {
          opacity: 1;
        }

        .annotation-editor {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .annotation-input {
          width: 100%;
          min-height: 80px;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid var(--primary-accent);
          border-radius: 8px;
          padding: 0.75rem;
          color: white;
          font-family: inherit;
          font-size: 1rem;
          resize: vertical;
          outline: none;
        }

        .btn-save-note {
          align-self: flex-end;
          background: var(--primary-accent);
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-save-note:hover {
          background: #4f46e5;
        }

        .eval-actions {
          display: flex;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .eval-btn {
          flex: 1;
          padding: 1rem 0.5rem;
          border: none;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }

        .eval-subtitle {
          font-size: 0.75rem;
          font-weight: 400;
          opacity: 0.7;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .eval-again:hover { background: var(--danger-color); }
        .eval-good:hover { background: var(--warning-color); }
        .eval-easy:hover { background: var(--success-color); }
      `}</style>
    </div>
  );
};
