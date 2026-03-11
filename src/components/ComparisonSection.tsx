import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import './ComparisonSection.css';
import TrueFocus from './TrueFocus';

const ComparisonSection: React.FC = () => {
    const bannerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (bannerRef.current) {
            observer.observe(bannerRef.current);
        }

        return () => observer.disconnect();
    }, []);
    return (
        <section className="section" id="pricing" style={{ background: 'var(--bg-surface)', padding: '5rem 0' }}>
            <div className="container">

                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: 'var(--fs-h2)', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                        Por qué Foodfy
                    </h2>
                    <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 400, lineHeight: 1.6 }}>
                        Hasta un 70% de ahorro anual frente a soluciones independientes.
                    </p>
                </div>

                <div className="comparison-container">

                    {/* Traditional Stack */}
                    <div className="pricing-card traditional">
                        <div className="pricing-banner">Herramientas separadas</div>
                        <div className="pricing-content">
                            <div className="pricing-header">
                                <h3 className="pricing-title">Plan actual: herramientas sueltas</h3>
                            </div>
                            <p className="pricing-subtitle">Para restaurantes sin optimizar</p>

                            <div className="pricing-price-box">
                                <span className="pricing-strike">Costes fragmentados</span>
                                <div className="pricing-main-price">
                                    <div className="pricing-amount">&gt;2000€</div>
                                    <div className="pricing-context">
                                        <span>EUR/mes</span>
                                        <span>estimado</span>
                                    </div>
                                </div>
                            </div>

                            <p className="pricing-desc">
                                Suscripciones, comisiones y desarrollos por separado que reducen tu margen de beneficio directamente.
                            </p>

                            <div className="pricing-features-group">
                                <h4 className="pricing-features-title">Problemas actuales</h4>
                                <ul className="comp-list">
                                    <li><X className="text-red icon" size={18} /> <span>Desarrollos a medida (Agencias/Freelancers)</span></li>
                                    <li><X className="text-red icon" size={18} /> <span>Suscripciones web (Hostinger, Shopify, etc)</span></li>
                                    <li><X className="text-red icon" size={18} /> <span>Software de Facturación (Holded, Anfix)</span></li>
                                    <li><X className="text-red icon" size={18} /> <span>CRMs y Email Marketing separados</span></li>
                                    <li><X className="text-red icon" size={18} /> <span style={{ color: '#ef4444', fontWeight: 600 }}>Caos operativo y datos desconectados</span></li>
                                </ul>
                            </div>

                            <button className="pricing-btn">Mantener caos</button>
                        </div>
                    </div>

                    <div className="brutalist-comparison-vs">VS</div>

                    {/* Foodify Stack */}
                    <div className="pricing-card foodify">
                        <div className="pricing-banner">1 € al mes los primeros 3 meses</div>
                        <div className="pricing-content">
                            <div className="pricing-header">
                                <h3 className="pricing-title">
                                    <TrueFocus 
                                        sentence="Ecosistema Foodfy"
                                        manualMode={false}
                                        blurAmount={4}
                                        borderColor="#a65efe"
                                        animationDuration={0.6}
                                        pauseBetweenAnimations={1.5}
                                    />
                                </h3>
                                <span className="pricing-badge">LA SOLUCIÓN DEFINITIVA</span>
                            </div>
                            <p className="pricing-subtitle">Para restaurantes y dark kitchens</p>

                            <div className="pricing-price-box">
                                <span className="pricing-strike">&gt;2000 € /mes</span>
                                <div className="pricing-main-price">
                                    <div className="pricing-amount">1 €</div>
                                    <div className="pricing-context">
                                        <span>EUR/mes</span>
                                        <span>Primeros 3 meses</span>
                                    </div>
                                </div>
                            </div>

                            <p className="pricing-desc">
                                Sustituye todas tus cuotas por una única plataforma integrada y recupera el control de tu negocio.
                            </p>

                            <div className="pricing-features-group">
                                <h4 className="pricing-features-title">Funciones destacadas</h4>
                                <ul className="comp-list">
                                    <li><Check className="text-green icon" size={18} /> <span className="text-dark">IA 24/7 (Ventas y Atención)</span></li>
                                    <li><Check className="text-green icon" size={18} /> <span className="text-dark">Web Corporativa + Pedidos Propios</span></li>
                                    <li><Check className="text-green icon" size={18} /> <span className="text-dark">Facturación Automática Incluida</span></li>
                                    <li><Check className="text-green icon" size={18} /> <span className="text-dark">App Completa (Dashboard, CRM, KDS)*</span></li>
                                    <li><Check className="text-green icon" size={18} /> <span className="text-green" style={{ fontWeight: 600 }}>Todo centralizado en 1 solo lugar</span></li>
                                </ul>
                            </div>

                            <a href="/contacto" className="pricing-btn">Prueba gratis</a>
                        </div>
                    </div>

                </div>

                <div
                    ref={bannerRef}
                    className={`brutalist-savings-banner ${isVisible ? 'visible' : ''}`}
                    style={{ marginTop: '3rem' }}
                >
                    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                        <h3 className="savings-title" style={{ fontSize: '1.6rem', marginBottom: '1rem', fontWeight: 800, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                            No pagues por lo que podemos unificar
                        </h3>
                        <p style={{ fontSize: '1.05rem', color: '#e4e4e7', fontWeight: 500, maxWidth: '650px', margin: '0 auto', lineHeight: 1.6, textShadow: '0 1px 5px rgba(0,0,0,0.5)' }}>
                            Foodfy te entrega el expertise tecnológico de las grandes cadenas por una fracción del coste. Actualizaciones mensuales constantes sin fees ocultos.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ComparisonSection;
