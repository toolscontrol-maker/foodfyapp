import React, { useEffect, useState } from 'react';
import { Instagram } from 'lucide-react';
import Balatro from './Balatro';

const FIXED_MESSAGES = [
    { title: 'The Opportunity App.', subtitle: 'To manage, move and grow money.' },
    { title: 'Cobra desde cualquier lugar.', subtitle: 'Sin fricciones y en segundos.' },
    { title: 'Control total de tu negocio.', subtitle: 'Datos claros para decidir mejor.' }
];

const Navbar: React.FC = () => {
    const [showFixedText, setShowFixedText] = useState(false);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            setShowFixedText(window.scrollY > 120);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % FIXED_MESSAGES.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <nav className="navbar" style={{
                position: 'fixed',
                top: '8px',
                left: '0',
                right: '0',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                pointerEvents: 'none' // permite hacer clic detrás del nav donde no haya elementos
            }}>{/*  */}
                <div className="navbar-capsule" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(20, 20, 25, 0.55)',
                    backdropFilter: 'blur(50px) saturate(200%)',
                    WebkitBackdropFilter: 'blur(50px) saturate(200%)',
                    padding: 'var(--nav-padding, 0.75rem 0.5rem 0.75rem 0.5rem)',
                    borderRadius: '16px',
                    width: 'fit-content',
                    maxWidth: '98%',
                    border: '1px solid rgba(166, 94, 254, 0.25)',
                    gap: 'var(--nav-gap, 0.5rem)',
                    pointerEvents: 'auto',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(166,94,254,0.1), 0 0 0 1px rgba(166,94,254,0.1)',
                    transition: 'all 0.2s ease'
                }}>

                    <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', height: '100%', paddingLeft: '4px' }}>
                        <span style={{
                            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                            fontWeight: 900,
                            fontSize: '1.45rem',
                            letterSpacing: '-0.06em',
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase'
                        }}>FOODIFY</span>
                    </a>

                    <div className="social-media-wrapper" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginRight: 'auto',
                        marginLeft: '1.2rem'
                    }}>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="instagram-link" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', transition: 'var(--transition)' }}>
                            <Instagram size={16} strokeWidth={2} />
                        </a>
                    </div>

                    <div style={{ padding: '1.5px', position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '0',
                            right: '0',
                            bottom: '0',
                            borderRadius: '13px',
                            overflow: 'hidden',
                            pointerEvents: 'none'
                        }}>
                            <Balatro
                                color1="#DE443B"
                                color2="#006BB4"
                                color3="#162325"
                                isRotate={true}
                                spinSpeed={3.0}
                                contrast={2.5}
                                mouseInteraction={true}
                            />
                        </div>
                        <a href="/contacto" className="btn-acceder-neon" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.25rem 0.65rem 0.25rem 0.25rem',
                            borderRadius: '12px',
                            textDecoration: 'none',
                            color: 'var(--text-primary)',
                            fontWeight: 700,
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            zIndex: 1,
                            border: '1px solid rgba(166, 94, 254, 0.3)',
                            background: 'rgba(30, 30, 35, 0.85)'
                        }}>
                            <div className="btn-neon-icon">
                                <img src="/app-button-icon-v4.png" alt="Foodfy Icon" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)' }}>Acceder a la APP</span>
                        </a>
                    </div>
                </div>

                <style>
                    {`
                @import url('https://fonts.googleapis.com/css2?family=League+Spartan:wght@800;900&display=swap');
                
                :root {
                    --nav-gap: 2.5rem;
                    --nav-link-gap: 2rem;
                    --nav-padding: 0.5rem 0.5rem 0.5rem 1.5rem;
                    --nav-font-size: 0.875rem;
                    --logo-height: 40px;
                }
                @media (max-width: 768px) {
                    :root {
                        --nav-gap: 1.25rem;
                        --nav-link-gap: 0.75rem;
                        --nav-padding: 0.35rem 0.35rem 0.35rem 1rem;
                        --nav-font-size: 0.7rem;
                        --logo-height: 28px;
                    }
                }
                @media (max-width: 480px) {
                    :root {
                        --nav-gap: 0.6rem;
                        --nav-link-gap: 0.5rem;
                        --nav-padding: 0.3rem 0.3rem 0.3rem 0.75rem;
                        --nav-font-size: 0.6rem;
                        --logo-height: 22px;
                    }
                    .navbar-capsule .btn { padding: 0.35rem 0.75rem !important; font-size: 0.65rem !important; }
                }
                @media (max-width: 360px) {
                    :root {
                        --nav-gap: 0.4rem;
                        --nav-link-gap: 0.35rem;
                        --nav-padding: 0.25rem 0.25rem 0.25rem 0.6rem;
                        --nav-font-size: 0.55rem;
                        --logo-height: 20px;
                    }
                }
                .navbar img { height: var(--logo-height) !important; }
                
                .btn-acceder-neon {
                    border: 1px solid rgba(166, 94, 254, 0.3);
                    background: rgba(30, 30, 35, 0.85);
                    box-shadow: 0 0 10px rgba(166, 94, 254, 0.2);
                }
                .btn-acceder-neon:hover {
                    background: rgba(40, 40, 45, 1);
                    box-shadow: 0 0 15px rgba(166, 94, 254, 0.4);
                    transform: translateY(-1px);
                }
                .btn-neon-icon {
                    width: 36px;
                    height: 36px;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                `}
                </style>
            </nav>
            <div
                className="scroll-fixed-text"
                style={{
                    position: 'fixed',
                    top: '90px',
                    left: '50%',
                    transform: `translateX(-50%) ${showFixedText ? 'translateY(0)' : 'translateY(-8px)'}`,
                    textAlign: 'center',
                    pointerEvents: 'none',
                    zIndex: 90,
                    opacity: showFixedText ? 1 : 0,
                    transition: 'opacity 240ms ease, transform 240ms ease',
                    background: 'rgba(20, 20, 25, 0.85)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)'
                }}
                aria-hidden={!showFixedText}
            >
                <p style={{
                    margin: 0,
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontWeight: 800,
                    fontSize: 'clamp(0.9rem, 1.5vw, 1.3rem)',
                    lineHeight: 1,
                    color: 'var(--text-primary)'
                }}>
                    {FIXED_MESSAGES[messageIndex].title}
                </p>
                <p style={{
                    margin: '0.15rem 0 0 0',
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontWeight: 600,
                    fontSize: 'clamp(0.75rem, 0.9vw, 1.1rem)',
                    lineHeight: 1.1,
                    color: 'var(--text-secondary)'
                }}>
                    {FIXED_MESSAGES[messageIndex].subtitle}
                </p>
            </div>
        </>
    );
};

export default Navbar;
