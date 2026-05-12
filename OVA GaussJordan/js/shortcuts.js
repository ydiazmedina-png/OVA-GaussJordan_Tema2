// Sistema de atajos de teclado para navegación
class KeyboardShortcuts {
    constructor() {
        this.sections = ['introduccion', 'objetivos', 'contenido', 'actividades', 'evaluacion', 'recursos', 'bibliografia'];
        this.shortcuts = {
            '1': 'introduccion',
            '2': 'objetivos', 
            '3': 'contenido',
            '4': 'actividades',
            '5': 'evaluacion',
            '6': 'recursos',
            '7': 'bibliografia',
            'ArrowLeft': 'prev',
            'ArrowRight': 'next',
            'Home': 'first',
            'End': 'last',
            'h': 'toggleHelp',
            'Escape': 'closeHelp'
        };
        this.helpVisible = false;
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        this.createHelpModal();
        this.addHelpButton();
    }

    handleKeyPress(e) {
        // Ignorar si está en un campo de entrada
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.contentEditable === 'true') {
            return;
        }

        const key = e.key;
        const action = this.shortcuts[key];

        if (action) {
            e.preventDefault();
            
            switch (action) {
                case 'prev':
                    this.navigateToPrevious();
                    break;
                case 'next':
                    this.navigateToNext();
                    break;
                case 'first':
                    this.navigateToSection(0);
                    break;
                case 'last':
                    this.navigateToSection(this.sections.length - 1);
                    break;
                case 'toggleHelp':
                    this.toggleHelp();
                    break;
                case 'closeHelp':
                    if (this.helpVisible) {
                        this.hideHelp();
                    }
                    break;
                default:
                    if (this.sections.includes(action)) {
                        this.navigateToSection(action);
                    }
            }
        }
    }

    navigateToSection(sectionOrIndex) {
        let sectionId;
        let index;

        if (typeof sectionOrIndex === 'number') {
            index = sectionOrIndex;
            sectionId = this.sections[index];
        } else {
            sectionId = sectionOrIndex;
            index = this.sections.indexOf(sectionId);
        }

        const link = document.querySelector(`[data-target="${sectionId}"]`);
        if (link) {
            link.click();
            this.showNavigationFeedback(sectionId, index);
        }
    }

    navigateToPrevious() {
        const currentSection = document.querySelector('.content-pane.active');
        if (currentSection) {
            const currentIndex = this.sections.indexOf(currentSection.id);
            if (currentIndex > 0) {
                this.navigateToSection(currentIndex - 1);
            }
        }
    }

    navigateToNext() {
        const currentSection = document.querySelector('.content-pane.active');
        if (currentSection) {
            const currentIndex = this.sections.indexOf(currentSection.id);
            if (currentIndex < this.sections.length - 1) {
                this.navigateToSection(currentIndex + 1);
            }
        }
    }

    showNavigationFeedback(sectionId, index) {
        // Crear indicador visual sutil
        const feedback = document.createElement('div');
        feedback.className = 'fixed bottom-4 left-4 bg-slate-800 text-white px-3 py-2 rounded-lg text-sm z-50 transition-all duration-300';
        feedback.innerHTML = `
            <div class="flex items-center gap-2">
                <span class="text-green-400">⌨️</span>
                <span>Sección ${index + 1}: ${this.getSectionName(sectionId)}</span>
            </div>
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.style.opacity = '0';
            setTimeout(() => {
                if (feedback.parentNode) {
                    feedback.parentNode.removeChild(feedback);
                }
            }, 300);
        }, 1500);
    }

    getSectionName(sectionId) {
        const names = {
            'introduccion': 'Introducción',
            'objetivos': 'Objetivos',
            'contenido': 'Contenido',
            'actividades': 'Actividades',
            'evaluacion': 'Evaluación',
            'recursos': 'Recursos',
            'bibliografia': 'Bibliografía'
        };
        return names[sectionId] || sectionId;
    }

    createHelpModal() {
        const helpModal = document.createElement('div');
        helpModal.id = 'keyboard-help-modal';
        helpModal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center p-4';
        helpModal.innerHTML = `
            <div class="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-bold text-slate-800">⌨️ Atajos de Teclado</h3>
                        <button id="close-help-btn" class="text-slate-500 hover:text-slate-700 text-2xl">&times;</button>
                    </div>
                    
                    <div class="space-y-3 text-sm">
                        <div class="grid grid-cols-2 gap-2">
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">1-7</div>
                            <div>Navegar a secciones</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">←</div>
                            <div>Sección anterior</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">→</div>
                            <div>Siguiente sección</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">Home</div>
                            <div>Primera sección</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">End</div>
                            <div>Última sección</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">h</div>
                            <div>Mostrar ayuda</div>
                            
                            <div class="font-mono bg-slate-100 px-2 py-1 rounded text-center">Esc</div>
                            <div>Cerrar ayuda</div>
                        </div>
                        
                        <div class="mt-4 p-3 bg-green-50 rounded-lg">
                            <p class="text-xs text-green-700">
                                💡 <strong>Tip:</strong> Los atajos no funcionan mientras escribes en campos de texto.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(helpModal);
        
        // Event listeners para el modal
        document.getElementById('close-help-btn').addEventListener('click', () => this.hideHelp());
        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                this.hideHelp();
            }
        });
    }

    addHelpButton() {
        const helpButton = document.createElement('button');
        helpButton.id = 'keyboard-help-button';
        helpButton.className = 'fixed bottom-4 right-4 bg-slate-700 text-white p-3 rounded-full shadow-lg hover:bg-slate-800 transition-colors z-40';
        helpButton.innerHTML = '⌨️';
        helpButton.title = 'Atajos de teclado (h)';
        helpButton.setAttribute('aria-label', 'Mostrar ayuda de atajos de teclado');
        
        document.body.appendChild(helpButton);
        
        helpButton.addEventListener('click', () => this.toggleHelp());
    }

    toggleHelp() {
        if (this.helpVisible) {
            this.hideHelp();
        } else {
            this.showHelp();
        }
    }

    showHelp() {
        const modal = document.getElementById('keyboard-help-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            this.helpVisible = true;
            
            // Animar entrada
            setTimeout(() => {
                modal.querySelector('.bg-white').style.animation = 'slideInUp 0.3s ease';
            }, 10);
        }
    }

    hideHelp() {
        const modal = document.getElementById('keyboard-help-modal');
        if (modal) {
            const content = modal.querySelector('.bg-white');
            content.style.animation = 'slideOutDown 0.3s ease';
            
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                this.helpVisible = false;
            }, 300);
        }
    }
}

// Animaciones CSS para el modal
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(20px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(20px);
            opacity: 0;
        }
    }
    
    #keyboard-help-button {
        transition: all 0.3s ease;
    }
    
    #keyboard-help-button:hover {
        transform: scale(1.1);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;
document.head.appendChild(style);

// Inicializar el sistema de atajos
const keyboardShortcuts = new KeyboardShortcuts();

// Hacer disponible globalmente
window.keyboardShortcuts = keyboardShortcuts;
