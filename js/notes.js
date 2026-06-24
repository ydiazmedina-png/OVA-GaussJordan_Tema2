// Sistema de notas personales por sección
class NotesManager {
    constructor() {
        this.storageKey = 'ova_personal_notes';
        this.notes = {};
        this.currentSection = null;
        this.init();
    }

    init() {
        this.loadNotes();
        this.createNotesButton();
        this.createNotesPanel();
        this.setupNotesStyles();
        this.setupSectionChangeDetection();
    }

    loadNotes() {
        const savedNotes = localStorage.getItem(this.storageKey);
        if (savedNotes) {
            this.notes = JSON.parse(savedNotes);
        }
    }

    saveNotes() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.notes));
    }

    getCurrentSection() {
        const activeSection = document.querySelector('.content-pane.active');
        return activeSection ? activeSection.id : null;
    }

    getSectionNotes(sectionId) {
        return this.notes[sectionId] || '';
    }

    saveSectionNotes(sectionId, content) {
        this.notes[sectionId] = content;
        this.saveNotes();
        this.updateNotesIndicator(sectionId);
    }

    setupSectionChangeDetection() {
        // Observer para detectar cambios en las secciones activas
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('content-pane')) {
                        if (target.classList.contains('active')) {
                            this.onSectionChange(target.id);
                        }
                    }
                }
            });
        });

        // Observar todas las secciones de contenido
        document.querySelectorAll('.content-pane').forEach(pane => {
            observer.observe(pane, { attributes: true });
        });

        // Cargar sección inicial
        const initialSection = this.getCurrentSection();
        if (initialSection) {
            this.onSectionChange(initialSection);
        }
    }

    onSectionChange(sectionId) {
        this.currentSection = sectionId;
        this.loadNotesIntoPanel(sectionId);
        this.updateNotesButton();
        this.updateNotesIndicator(sectionId);
    }

    createNotesButton() {
        const notesButton = document.createElement('button');
        notesButton.id = 'notes-button';
        notesButton.className = 'fixed top-20 right-4 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 z-40';
        notesButton.innerHTML = '📝';
        notesButton.title = 'Mis notas';
        notesButton.setAttribute('aria-label', 'Abrir panel de notas personales');
        
        document.body.appendChild(notesButton);
        
        notesButton.addEventListener('click', () => this.toggleNotesPanel());
        
        // Crear indicador de notas
        this.createNotesIndicator();
    }

    createNotesIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'notes-indicator';
        indicator.className = 'absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center hidden';
        indicator.innerHTML = '📝';
        indicator.title = 'Esta sección tiene notas';
        
        const notesButton = document.getElementById('notes-button');
        if (notesButton) {
            notesButton.appendChild(indicator);
        }
    }

    updateNotesIndicator(sectionId) {
        const indicator = document.getElementById('notes-indicator');
        const hasNotes = this.getSectionNotes(sectionId).trim().length > 0;
        
        if (indicator) {
            if (hasNotes) {
                indicator.classList.remove('hidden');
            } else {
                indicator.classList.add('hidden');
            }
        }
    }

    updateNotesButton() {
        const button = document.getElementById('notes-button');
        const hasNotes = this.currentSection && this.getSectionNotes(this.currentSection).trim().length > 0;
        
        if (button) {
            if (hasNotes) {
                button.className = 'fixed top-20 right-4 bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-all duration-300 z-40';
            } else {
                button.className = 'fixed top-20 right-4 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 z-40';
            }
        }
    }

    createNotesPanel() {
        const panel = document.createElement('div');
        panel.id = 'notes-panel';
        panel.className = 'fixed right-0 top-0 h-full w-96 bg-white shadow-2xl transform translate-x-full transition-transform duration-300 z-50 overflow-hidden';
        panel.innerHTML = `
            <div class="h-full flex flex-col">
                <div class="p-4 border-b bg-slate-50">
                    <div class="flex justify-between items-center">
                        <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <span>📝</span>
                            <span>Mis Notas</span>
                        </h3>
                        <button id="close-notes-panel" class="text-slate-500 hover:text-slate-700 text-2xl">&times;</button>
                    </div>
                    <div class="mt-2">
                        <div class="text-sm text-slate-600">
                            Sección actual: <span id="current-section-name" class="font-medium">-</span>
                        </div>
                    </div>
                </div>
                
                <div class="flex-1 flex flex-col p-4">
                    <div class="mb-4">
                        <div class="flex justify-between items-center mb-2">
                            <label class="text-sm font-medium text-slate-700">Escribe tus notas:</label>
                            <div class="flex gap-2">
                                <button id="clear-current-notes" class="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-colors">
                                    Limpiar
                                </button>
                                <button id="export-notes" class="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 transition-colors">
                                    Exportar
                                </button>
                            </div>
                        </div>
                        <textarea 
                            id="notes-textarea" 
                            class="w-full h-64 p-3 border border-slate-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Escribe aquí tus notas personales sobre esta sección..."
                        ></textarea>
                        <div class="mt-1 text-xs text-slate-500">
                            <span id="char-count">0</span> caracteres | 
                            <span id="word-count">0</span> palabras
                        </div>
                    </div>
                    
                    <div class="border-t pt-4">
                        <h4 class="text-sm font-medium text-slate-700 mb-3">Otras secciones con notas:</h4>
                        <div id="other-sections-notes" class="space-y-2 max-h-48 overflow-y-auto">
                            <!-- Se cargarán dinámicamente -->
                        </div>
                    </div>
                </div>
                
                <div class="p-4 border-t bg-slate-50">
                    <div class="text-xs text-slate-500 text-center">
                        💡 Las notas se guardan automáticamente y son privadas
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        // Event listeners
        document.getElementById('close-notes-panel').addEventListener('click', () => this.hideNotesPanel());
        document.getElementById('clear-current-notes').addEventListener('click', () => this.clearCurrentNotes());
        document.getElementById('export-notes').addEventListener('click', () => this.exportNotes());
        
        const textarea = document.getElementById('notes-textarea');
        textarea.addEventListener('input', () => this.onNotesChange());
        textarea.addEventListener('blur', () => this.saveCurrentNotes());
    }

    toggleNotesPanel() {
        const panel = document.getElementById('notes-panel');
        if (panel.style.transform === 'translateX(0px)') {
            this.hideNotesPanel();
        } else {
            this.showNotesPanel();
        }
    }

    showNotesPanel() {
        const panel = document.getElementById('notes-panel');
        panel.style.transform = 'translateX(0px)';
        
        // Enfocar el textarea
        setTimeout(() => {
            const textarea = document.getElementById('notes-textarea');
            if (textarea) {
                textarea.focus();
            }
        }, 300);
    }

    hideNotesPanel() {
        const panel = document.getElementById('notes-panel');
        panel.style.transform = 'translateX(100%)';
        
        // Guardar notas al cerrar
        this.saveCurrentNotes();
    }

    loadNotesIntoPanel(sectionId) {
        const textarea = document.getElementById('notes-textarea');
        const sectionName = document.getElementById('current-section-name');
        const otherSections = document.getElementById('other-sections-notes');
        
        if (textarea) {
            textarea.value = this.getSectionNotes(sectionId);
            this.updateCharCount();
        }
        
        if (sectionName) {
            sectionName.textContent = this.getSectionDisplayName(sectionId);
        }
        
        if (otherSections) {
            this.loadOtherSectionsNotes(sectionId);
        }
    }

    getSectionDisplayName(sectionId) {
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

    loadOtherSectionsNotes(currentSectionId) {
        const container = document.getElementById('other-sections-notes');
        if (!container) return;
        
        const sectionsWithNotes = Object.keys(this.notes).filter(id => 
            id !== currentSectionId && this.notes[id].trim().length > 0
        );
        
        if (sectionsWithNotes.length === 0) {
            container.innerHTML = '<p class="text-sm text-slate-500 italic">No hay notas en otras secciones</p>';
        } else {
            container.innerHTML = sectionsWithNotes.map(sectionId => `
                <div class="flex items-center justify-between p-2 bg-slate-50 rounded hover:bg-slate-100 transition-colors">
                    <button onclick="notesManager.navigateToSectionAndOpenNotes('${sectionId}')" 
                            class="text-left flex-1 text-sm text-slate-700 hover:text-blue-600">
                        ${this.getSectionDisplayName(sectionId)}
                    </button>
                    <div class="flex items-center gap-2">
                        <span class="text-xs text-slate-500">${this.notes[sectionId].length} caracteres</span>
                        <button onclick="notesManager.deleteSectionNotes('${sectionId}')" 
                                class="text-red-500 hover:text-red-700 text-sm">
                            🗑️
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    navigateToSectionAndOpenNotes(sectionId) {
        const link = document.querySelector(`[data-target="${sectionId}"]`);
        if (link) {
            link.click();
            
            // Abrir panel de notas después de cambiar de sección
            setTimeout(() => {
                this.showNotesPanel();
            }, 300);
        }
    }

    onNotesChange() {
        this.updateCharCount();
        
        // Auto-guardado cada 2 segundos mientras se escribe
        clearTimeout(this.autoSaveTimeout);
        this.autoSaveTimeout = setTimeout(() => {
            this.saveCurrentNotes();
        }, 2000);
    }

    updateCharCount() {
        const textarea = document.getElementById('notes-textarea');
        const charCount = document.getElementById('char-count');
        const wordCount = document.getElementById('word-count');
        
        if (textarea && charCount && wordCount) {
            const text = textarea.value;
            charCount.textContent = text.length;
            wordCount.textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
        }
    }

    saveCurrentNotes() {
        if (!this.currentSection) return;
        
        const textarea = document.getElementById('notes-textarea');
        if (textarea) {
            this.saveSectionNotes(this.currentSection, textarea.value);
            this.updateNotesButton();
            this.updateNotesIndicator(this.currentSection);
        }
    }

    clearCurrentNotes() {
        if (!this.currentSection) return;
        
        if (confirm('¿Estás seguro de que quieres eliminar las notas de esta sección?')) {
            const textarea = document.getElementById('notes-textarea');
            if (textarea) {
                textarea.value = '';
                this.saveCurrentNotes();
                this.updateCharCount();
                this.showNotification('Notas eliminadas', 'info');
            }
        }
    }

    deleteSectionNotes(sectionId) {
        if (confirm(`¿Eliminar las notas de "${this.getSectionDisplayName(sectionId)}"?`)) {
            delete this.notes[sectionId];
            this.saveNotes();
            
            if (this.currentSection === sectionId) {
                const textarea = document.getElementById('notes-textarea');
                if (textarea) {
                    textarea.value = '';
                    this.updateCharCount();
                }
                this.updateNotesButton();
                this.updateNotesIndicator(sectionId);
            }
            
            this.loadOtherSectionsNotes(this.currentSection);
            this.showNotification('Notas eliminadas', 'info');
        }
    }

    exportNotes() {
        const allNotes = Object.keys(this.notes).map(sectionId => {
            return `${this.getSectionDisplayName(sectionId)}:\n${'='.repeat(50)}\n${this.notes[sectionId] || '(Sin notas)'}\n\n`;
        }).join('');
        
        const blob = new Blob([allNotes], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `notas_ova_gaussjordan_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Notas exportadas correctamente', 'success');
    }

    showNotification(message, type = 'info') {
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            warning: 'bg-yellow-500',
            info: 'bg-blue-500'
        };
        
        const notification = document.createElement('div');
        notification.className = `fixed top-20 left-1/2 transform -translate-x-1/2 ${colors[type]} text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300`;
        notification.innerHTML = `
            <div class="flex items-center gap-2">
                <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translate(-50%, -20px)';
        }, 2000);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 2500);
    }

    setupNotesStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #notes-panel {
                box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
            }
            
            #notes-textarea {
                font-family: inherit;
                line-height: 1.5;
            }
            
            #notes-button:hover {
                transform: scale(1.1);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            #notes-indicator {
                animation: bounce 2s infinite;
            }
            
            @keyframes bounce {
                0%, 20%, 50%, 80%, 100% {
                    transform: translateY(0);
                }
                40% {
                    transform: translateY(-4px);
                }
                60% {
                    transform: translateY(-2px);
                }
            }
            
            /* Modo oscuro */
            .dark-mode #notes-panel {
                background-color: rgb(30 41 59);
                color: rgb(248 250 252);
            }
            
            .dark-mode #notes-panel .p-4.border-b {
                background-color: rgb(15 23 42);
                border-color: rgb(51 65 85);
            }
            
            .dark-mode #notes-panel .p-4.border-t {
                background-color: rgb(15 23 42);
                border-color: rgb(51 65 85);
            }
            
            .dark-mode #notes-textarea {
                background-color: rgb(51 65 85);
                color: rgb(248 250 252);
                border-color: rgb(71 85 105);
            }
            
            .dark-mode #notes-textarea:focus {
                border-color: #3b82f6;
            }
            
            .dark-mode .bg-slate-50 {
                background-color: rgb(51 65 85) !important;
            }
            
            .dark-mode .hover\\:bg-slate-100:hover {
                background-color: rgb(71 85 105) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Inicializar el gestor de notas
const notesManager = new NotesManager();

// Hacer disponible globalmente
window.notesManager = notesManager;
