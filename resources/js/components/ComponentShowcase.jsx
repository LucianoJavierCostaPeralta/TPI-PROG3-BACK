import {
    Description,
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Switch,
    Tab,
    TabGroup,
    TabList,
    TabPanel,
    TabPanels,
} from '@headlessui/react';
import { useState } from 'react';

const tabs = [
    {
        name: 'Modal',
        title: 'Dialog accesible',
        text: 'Abre y cierra un modal real con manejo de foco y cierre por escape.',
    },
    {
        name: 'Tabs',
        title: 'Navegacion por paneles',
        text: 'Cambia entre vistas sin recargar, ideal para dashboards y ajustes.',
    },
    {
        name: 'Switch',
        title: 'Estado interactivo',
        text: 'Control basico para preferencias, filtros o activaciones.',
    },
];

function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function ComponentShowcase() {
    const [isOpen, setIsOpen] = useState(false);
    const [enabled, setEnabled] = useState(true);

    return (
        <section className="showcase">
            <div className="showcase-header">
                <div>
                    <span className="badge">Headless UI</span>
                    <h3>Componentes interactivos listos para usar</h3>
                </div>

                <button
                    type="button"
                    className="primary-button"
                    onClick={() => setIsOpen(true)}
                >
                    Abrir modal
                </button>
            </div>

            <div className="showcase-grid">
                <div className="showcase-card">
                    <h4>Tabs</h4>
                    <TabGroup>
                        <TabList className="tab-list">
                            {tabs.map((tab) => (
                                <Tab
                                    key={tab.name}
                                    className={({ selected }) =>
                                        classNames(
                                            'tab-button',
                                            selected && 'tab-button-active',
                                        )
                                    }
                                >
                                    {tab.name}
                                </Tab>
                            ))}
                        </TabList>
                        <TabPanels className="tab-panels">
                            {tabs.map((tab) => (
                                <TabPanel key={tab.name} className="tab-panel">
                                    <h5>{tab.title}</h5>
                                    <p>{tab.text}</p>
                                </TabPanel>
                            ))}
                        </TabPanels>
                    </TabGroup>
                </div>

                <div className="showcase-card">
                    <h4>Accordion</h4>
                    <div className="accordion-list">
                        <Disclosure>
                            {({ open }) => (
                                <div className="accordion-item">
                                    <DisclosureButton className="accordion-button">
                                        <span>Que aporta esta libreria</span>
                                        <span>{open ? '-' : '+'}</span>
                                    </DisclosureButton>
                                    <DisclosurePanel className="accordion-panel">
                                        Resuelve accesibilidad, foco, teclado y
                                        estados de componentes complejos.
                                    </DisclosurePanel>
                                </div>
                            )}
                        </Disclosure>

                        <Disclosure>
                            {({ open }) => (
                                <div className="accordion-item">
                                    <DisclosureButton className="accordion-button">
                                        <span>Que seguis controlando vos</span>
                                        <span>{open ? '-' : '+'}</span>
                                    </DisclosureButton>
                                    <DisclosurePanel className="accordion-panel">
                                        El estilo visual completo, usando
                                        Tailwind y tus propios componentes.
                                    </DisclosurePanel>
                                </div>
                            )}
                        </Disclosure>
                    </div>
                </div>

                <div className="showcase-card">
                    <h4>Switch</h4>
                    <div className="switch-row">
                        <div>
                            <p className="switch-label">Modo demo activo</p>
                            <p className="switch-help">
                                Ejemplo simple de estado controlado con React.
                            </p>
                        </div>
                        <Switch
                            checked={enabled}
                            onChange={setEnabled}
                            className={classNames(
                                'switch-root',
                                enabled && 'switch-root-active',
                            )}
                        >
                            <span
                                aria-hidden="true"
                                className={classNames(
                                    'switch-thumb',
                                    enabled && 'switch-thumb-active',
                                )}
                            />
                        </Switch>
                    </div>
                </div>
            </div>

            <Dialog open={isOpen} onClose={setIsOpen} className="dialog-root">
                <DialogBackdrop className="dialog-backdrop" />
                <div className="dialog-wrapper">
                    <DialogPanel className="dialog-panel">
                        <DialogTitle className="dialog-title">
                            Modal de ejemplo
                        </DialogTitle>
                        <Description className="dialog-description">
                            Este modal viene de Headless UI y esta estilizado
                            con Tailwind en tu propio CSS.
                        </Description>
                        <div className="dialog-actions">
                            <button
                                type="button"
                                className="secondary-button"
                                onClick={() => setIsOpen(false)}
                            >
                                Cerrar
                            </button>
                            <button
                                type="button"
                                className="primary-button"
                                onClick={() => setIsOpen(false)}
                            >
                                Entendido
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
        </section>
    );
}
