import Navbar from '../components/Navbar';

export default function MainLayout({ children }) {
    return (
        <div className="app-shell">
            <header className="topbar">
                <div>
                    <p className="eyebrow">Laravel + React</p>
                    <h1>Proyecto base</h1>
                </div>

                <Navbar />
            </header>

            <main className="page-card">{children}</main>
        </div>
    );
}
