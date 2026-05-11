import { useEffect, useState } from 'react';
import ComponentShowcase from '../components/ComponentShowcase';
import StatusPanel from '../components/StatusPanel';

export default function HomePage() {
    const [status, setStatus] = useState({
        loading: true,
        error: null,
        data: null,
    });

    useEffect(() => {
        let active = true;

        async function loadStatus() {
            try {
                const response = await fetch('/api/status', {
                    headers: {
                        Accept: 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error('No se pudo consultar la API.');
                }

                const data = await response.json();

                if (active) {
                    setStatus({ loading: false, error: null, data });
                }
            } catch (error) {
                if (active) {
                    setStatus({
                        loading: false,
                        error: error.message,
                        data: null,
                    });
                }
            }
        }

        loadStatus();

        return () => {
            active = false;
        };
    }, []);

    return (
        <section className="page-content">
            <span className="badge">Inicio</span>
            <h2>Laravel maneja el backend y React las páginas.</h2>
            <p>
                Esta base ya viene lista para seguir construyendo vistas como
                componentes React, mientras Laravel sigue sirviendo rutas,
                controladores, migraciones y APIs.
            </p>
            <ComponentShowcase />
            <StatusPanel status={status} />
        </section>
    );
}
