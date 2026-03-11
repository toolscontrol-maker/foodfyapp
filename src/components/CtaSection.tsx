import React from 'react';
import { ArrowRight } from 'lucide-react';

const CtaSection: React.FC = () => {
    return (
        <section className="section cta-section" id="registro" style={{ background: 'var(--bg-color)', padding: '5rem 0' }}>
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>

                <div style={{
                    position: 'relative',
                    overflow: 'hidden',
                    textAlign: 'center',
                    maxWidth: '720px',
                    margin: '0 auto',
                    padding: '3.5rem 2rem',
                    background: 'transparent',
                    border: '1px solid var(--border-glow)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: '0 0 40px rgba(166, 94, 254, 0.15)'
                }}>
                    {/* Background Video for CTA */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            zIndex: 0,
                            opacity: 0.65
                        }}
                    >
                        <source src="/cta-background.mp4" type="video/mp4" />
                    </video>

                    {/* Gradient overlay for better readability over the video */}
                    <div style={{
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%',
                        background: 'radial-gradient(ellipse at center, rgba(166, 94, 254, 0.25) 0%, rgba(11, 10, 17, 0.95) 100%)',
                        zIndex: 1
                    }}></div>

                    <div style={{ position: 'relative', zIndex: 2 }}>

                        <div className="badge" style={{ marginBottom: '1.5rem', background: 'var(--bg-glass)', borderColor: 'rgba(166, 94, 254, 0.3)' }}>
                            Nuevas herramientas cada mes
                        </div>

                        <h2 style={{
                            fontSize: 'var(--fs-h2)',
                            fontWeight: 800,
                            lineHeight: 1.1,
                            marginBottom: '1rem',
                            color: 'var(--text-primary)'
                        }}>
                            Empieza a transformar tu negocio hoy
                        </h2>

                        <p style={{
                            fontSize: '1rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '2rem',
                            maxWidth: '500px',
                            margin: '0 auto 2rem auto',
                            fontWeight: 400,
                            lineHeight: 1.6
                        }}>
                            Prueba los agentes IA y transforma la manera en la que vendes, interactúas y gestionas tu negocio.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <a href="/contacto" className="btn btn-primary btn-large">
                                Empezar por 1€/mes <ArrowRight size={18} />
                            </a>
                            <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                                Promoción válida para los primeros 3 meses. Sin compromiso de permanencia.
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default CtaSection;
