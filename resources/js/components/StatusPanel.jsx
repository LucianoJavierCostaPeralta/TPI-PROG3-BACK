export default function StatusPanel({ status }) {
    return (
        <section className="status-panel">
            <h3>Estado de la API</h3>

            {status.loading && <p>Consultando `/api/status`...</p>}

            {status.error && <p>{status.error}</p>}

            {status.data && (
                <div className="status-row">
                    <span>
                        <strong>App:</strong> {status.data.app}
                    </span>
                    <span>
                        <strong>Status:</strong> {status.data.status}
                    </span>
                    <span>
                        <strong>Mensaje:</strong> {status.data.message}
                    </span>
                    <span>
                        <strong>Timestamp:</strong> {status.data.timestamp}
                    </span>
                </div>
            )}
        </section>
    );
}
