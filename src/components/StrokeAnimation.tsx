import React, { useEffect, useRef, useState } from 'react';

declare global {
    interface Window {
        HanziWriter: any;
    }
}

interface StrokeAnimationProps {
    hanzi: string;
    size?: number;
}

export const StrokeAnimation: React.FC<StrokeAnimationProps> = ({ hanzi, size = 120 }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const writersRef = useRef<any[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);

    const characters = hanzi.split('');

    useEffect(() => {
        if (!containerRef.current || !window.HanziWriter) return;

        // Clear previous writers
        writersRef.current = [];
        containerRef.current.innerHTML = '';

        characters.forEach((char) => {
            const charDiv = document.createElement('div');
            charDiv.style.display = 'inline-block';
            charDiv.style.margin = '0 4px';
            containerRef.current!.appendChild(charDiv);

            try {
                const writer = window.HanziWriter.create(charDiv, char, {
                    width: size,
                    height: size,
                    padding: 5,
                    strokeColor: '#e2e8f0',
                    radicalColor: '#818cf8',
                    outlineColor: 'rgba(255, 255, 255, 0.1)',
                    drawingColor: '#818cf8',
                    showOutline: true,
                    strokeAnimationSpeed: 1,
                    delayBetweenStrokes: 200,
                });
                writersRef.current.push(writer);
            } catch (e) {
                // Character not found in hanzi-writer data, skip silently
                console.warn(`Stroke data not available for: ${char}`);
            }
        });

        return () => {
            writersRef.current = [];
        };
    }, [hanzi, size]);

    const animateAll = async () => {
        if (isAnimating) return;
        setIsAnimating(true);

        for (const writer of writersRef.current) {
            await new Promise<void>((resolve) => {
                writer.animateCharacter({
                    onComplete: () => resolve()
                });
            });
        }

        setIsAnimating(false);
    };

    return (
        <div className="stroke-animation-container" onClick={(e) => { e.stopPropagation(); animateAll(); }}>
            <div ref={containerRef} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: size }} />
            <div className="stroke-hint" style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {isAnimating ? 'Animating...' : 'Tap to animate strokes'}
            </div>

            <style>{`
                .stroke-animation-container {
                    cursor: pointer;
                    padding: 0.75rem;
                    border-radius: 12px;
                    background: rgba(0, 0, 0, 0.15);
                    transition: background 0.2s;
                    margin: 1rem 0;
                }
                .stroke-animation-container:hover {
                    background: rgba(0, 0, 0, 0.25);
                }
                .stroke-animation-container svg {
                    overflow: visible;
                }
            `}</style>
        </div>
    );
};
