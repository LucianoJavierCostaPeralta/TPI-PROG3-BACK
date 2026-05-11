export default function AboutPage() {
    return (
        <section className="page-content">
            <span className="badge">Nosotros</span>
            <h2>Estructura simple para empezar rápido.</h2>
            <p>
                Podes agregar mas paginas en <code>resources/js/pages</code> y
                mas rutas en el router de React sin tocar la base del proyecto.
            </p>
            <div className="feature-grid">
                <article className="feature-card">
                    <h3>Frontend</h3>
                    <p>React Router para navegar paginas sin recargar.</p>
                </article>
                <article className="feature-card">
                    <h3>Backend</h3>
                    <p>Laravel listo para controladores, modelos y APIs.</p>
                </article>
                <article className="feature-card">
                    <h3>Build</h3>
                    <p>Vite configurado para desarrollo rapido y build final.</p>
                </article>
            </div>
        </section>
    );
}
