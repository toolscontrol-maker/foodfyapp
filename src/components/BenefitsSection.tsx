import React from 'react';
import './BenefitsSection.css';

const BENEFITS = [
    {
        title: 'Trabajadores que no fallan, nunca.',
        desc: 'Atiende WhatsApp y llamadas sin perder un solo pedido ni cliente.',
        image: '/agente-ia-image.png',
        badge: 'MÁS EFICIENCIA'
    },
    {
        title: 'Crea una tienda espectacular en segundos',
        desc: 'Los diseños predefinidos te permiten lanzar tu marca de forma rápida y sencilla.',
        image: 'https://placehold.co/800x600/f8fafc/334155?text=Web+Maker',
        badge: 'TEMAS PERSONALIZABLES'
    },
    {
        title: 'Conviértete en el más espabilado!',
        desc: 'Estadísticas, inventario y finanzas centralizados en un único panel.',
        image: 'https://placehold.co/800x600/f8fafc/334155?text=Dashboard',
        badge: 'TODO BAJO CONTROL'
    },
    {
        title: '¡Foodfy no tiene límites!',
        desc: 'Foodfy está pensado para crecer contigo, que te sientas cómodo, y vayas hasta el infinito y más allá!',
        image: 'https://placehold.co/800x600/f8fafc/334155?text=TPV+y+Cobros',
        badge: 'CONSIGUE RECOMPENSAS'
    }
];

const CAROUSELS = [
    {
        theme: 'general',
        bg: 'rgba(255, 255, 255, 0.02)', // default subtle
        direction: 'normal',
        features: [
            { emoji: '🤖', label: 'Agente IA 24/7', color: '#ede7f6', accent: '#6200ea' },
            { emoji: '📲', label: 'App de pedidos', color: '#e3f2fd', accent: '#0277bd' },
            { emoji: '📊', label: 'Analytics en tiempo real', color: '#e0f7fa', accent: '#00695c' },
            { emoji: '🌐', label: 'Tienda online propia', color: '#e3f2fd', accent: '#01579b' },
            { emoji: '🔐', label: 'Control de accesos', color: '#efebe9', accent: '#4e342e' },
            { emoji: '🛡️', label: 'Seguridad bancaria', color: '#eceff1', accent: '#455a64' },
            { emoji: '☁️', label: '100% en la nube', color: '#f5f5f5', accent: '#616161' },
            { emoji: '📈', label: 'Predicción de ventas', color: '#e8f5e9', accent: '#2e7d32' }
        ]
    },
    {
        theme: 'facturacion',
        bg: 'rgba(166, 94, 254, 0.05)', // slight primary tint
        direction: 'reverse',
        features: [
            { emoji: '🧾', label: 'Facturación automática', color: '#e8f5e9', accent: '#2e7d32' },
            { emoji: '🏛️', label: 'Declaración de impuestos', color: '#fff3e0', accent: '#e65100' },
            { emoji: '🌍', label: 'Múltiples monedas', color: '#e0f7fa', accent: '#00695c' },
            { emoji: '🔗', label: 'Enlaces de pago', color: '#ede7f6', accent: '#6200ea' },
            { emoji: '🏦', label: 'Conciliación bancaria', color: '#e3f2fd', accent: '#0277bd' },
            { emoji: '🔄', label: 'Cobros recurrentes', color: '#f3e5f5', accent: '#6a1b9a' },
            { emoji: '⚡', label: 'Transferencias 24h', color: '#fff8e1', accent: '#f57f17' },
            { emoji: '📉', label: 'Control de gastos', color: '#fce4ec', accent: '#c62828' }
        ]
    },
    {
        theme: 'restaurante',
        bg: 'rgba(255, 255, 255, 0.01)', // darker subtle
        direction: 'normal',
        features: [
            { emoji: '💳', label: 'TPV multidispositivo', color: '#fff8e1', accent: '#f57f17' },
            { emoji: '🧑‍🍳', label: 'KDS para cocina', color: '#fce4ec', accent: '#c62828' },
            { emoji: '⏱️', label: 'Sincronización a tiempo real', color: '#e8f5e9', accent: '#2e7d32' },
            { emoji: '📱', label: 'Pedidos QR', color: '#e3f2fd', accent: '#01579b' },
            { emoji: '⚖️', label: 'Control de escandallos', color: '#fff3e0', accent: '#e65100' },
            { emoji: '📦', label: 'Gestión de inventario', color: '#fff3e0', accent: '#e65100' },
            { emoji: '🕒', label: 'Gestión de turnos', color: '#efebe9', accent: '#4e342e' },
            { emoji: '🔔', label: 'Avisadores de sala', color: '#ede7f6', accent: '#6200ea' }
        ]
    },
    {
        theme: 'drivers',
        bg: 'rgba(126, 34, 206, 0.08)', // deeper purple tint
        direction: 'reverse',
        features: [
            { emoji: '🚗', label: 'Integración con drivers', color: '#f3e5f5', accent: '#6a1b9a' },
            { emoji: '📍', label: 'Conexión a tiempo real', color: '#e0f7fa', accent: '#00695c' },
            { emoji: '🗺️', label: 'Rutas optimizadas', color: '#e8f5e9', accent: '#1b5e20' },
            { emoji: '⏱️', label: 'Tiempos de entrega exactos', color: '#fff8e1', accent: '#f57f17' },
            { emoji: '🎯', label: 'Asignación automática', color: '#e3f2fd', accent: '#0277bd' },
            { emoji: '📡', label: 'Seguimiento GPS', color: '#eceff1', accent: '#455a64' },
            { emoji: '💵', label: 'Propinas para drivers', color: '#e8f5e9', accent: '#2e7d32' },
            { emoji: '🛵', label: 'Flota propia o externa', color: '#fff3e0', accent: '#e65100' }
        ]
    },
    {
        theme: 'marketing',
        bg: 'rgba(255, 255, 255, 0.02)', // default subtle
        direction: 'normal',
        features: [
            { emoji: '💬', label: 'WhatsApp automático', color: '#e8f5e9', accent: '#1b5e20' },
            { emoji: '🛒', label: 'Recuperación de carritos', color: '#fce4ec', accent: '#c62828' },
            { emoji: '📢', label: 'Campañas automáticas', color: '#ede7f6', accent: '#6200ea' },
            { emoji: '⭐', label: 'Programa de puntos', color: '#fffde7', accent: '#f9a825' },
            { emoji: '🎟️', label: 'Códigos de descuento', color: '#fff8e1', accent: '#f57f17' },
            { emoji: '🧠', label: 'Segmentación IA', color: '#e3f2fd', accent: '#0277bd' },
            { emoji: '📝', label: 'Reseñas automáticas', color: '#fff3e0', accent: '#e65100' },
            { emoji: '🎁', label: 'Regalos por fidelidad', color: '#f3e5f5', accent: '#6a1b9a' }
        ]
    }
];

const BenefitsSection: React.FC = () => {

    return (
        <>
        <section className="section" id="razones" style={{ background: 'var(--bg-color)', padding: '5rem 0', borderTop: '1px solid var(--border-color)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <div className="brutalist-badge" style={{ marginBottom: '1.5rem', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-secondary)', fontWeight: 600, padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', display: 'inline-block', fontSize: '0.85rem' }}>
                        Foodfy es tu mayor aliado
                    </div>
                    <h2 style={{ fontSize: 'var(--fs-h2)', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                        Hay MIL razones para elegirnos
                    </h2>
                </div>

                <div className="benefits-cards-grid">
                    {BENEFITS.map((benefit, idx) => (
                        <div className="benefit-card" key={idx}>
                            <div className="benefit-img-box">
                                <span className="benefit-badge">{benefit.badge}</span>
                                <img src={benefit.image} alt={benefit.title} className="benefit-img" />
                            </div>
                            <div className="benefit-content">
                                <h3>{benefit.title}</h3>
                                <p>{benefit.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* --- APP ECOSYSTEM SEPARATOR SECTION (SHOPIFY STYLE FADE) --- */}
        <section 
            className="section" 
            id="ecosistema-apps" 
            style={{ 
                background: 'linear-gradient(180deg, #0B0A11 0%, #060B19 60%, #030712 100%)', 
                paddingTop: '2rem',
                paddingBottom: '8rem',
                borderTop: '1px solid rgba(166, 94, 254, 0.1)',
                borderBottom: '1px solid rgba(166, 94, 254, 0.1)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Stacked 5-Carousel ticker area (App Store style) with Fade Out Gradient */}
            <div className="features-stack-container" style={{ 
                position: 'relative', 
                zIndex: 1, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '1rem',
                WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 95%)',
                maskImage: 'linear-gradient(to bottom, black 30%, transparent 95%)',
            }}>
                {CAROUSELS.map((carousel, cIdx) => (
                    <div
                        key={cIdx}
                        className="features-ticker-wrapper"
                    >
                        {/* Repeat the array 10 times to ensure it covers even 4K ultra-wide screens flawlessly */}
                        <div className={`features-ticker-track ${carousel.direction === 'reverse' ? 'reverse' : ''}`}>
                            {Array(10).fill(carousel.features).flat().map((feat, i) => (
                                <div
                                    key={`${cIdx}-${i}`}
                                    className="features-ticker-card"
                                    style={{ background: feat.color }}
                                >
                                    <div className="features-ticker-card-icon">{feat.emoji}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Teaser text floating in the dark abyss below masks */}
            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: '-3rem', padding: '0 1rem' }}>
                <p style={{
                    fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                    fontWeight: 800,
                    color: '#fff',
                    margin: 0,
                    letterSpacing: '-0.04em',
                    textShadow: '0 4px 20px rgba(0,0,0,0.8)'
                }}>
                    Aplicaciones, funcionalidades, <br className="hide-desktop" />
                    y secciones <span style={{ color: 'var(--primary)' }}>para todo lo demás!</span>
                </p>
                <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: 'clamp(0.95rem, 2vw, 1.15rem)', fontWeight: 500, opacity: 0.9 }}>
                    Un ecosistema infinito de potentes herramientas conectadas.
                </p>
            </div>
        </section>
        </>
    );
};

export default BenefitsSection;
