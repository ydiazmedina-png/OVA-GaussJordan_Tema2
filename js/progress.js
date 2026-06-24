// Sistema de gestión de progreso del OVA
class ProgressManager {
    constructor() {
        this.sections = ['introduccion', 'objetivos', 'contenido', 'actividades', 'evaluacion', 'recursos', 'bibliografia'];
        this.storageKey = 'ova_gaussjordan_progress';
        this.init();
    }

    init() {
        // Cargar progreso guardado
        this.loadProgress();
        
        // Actualizar progreso cuando cambia la sección activa
        document.addEventListener('DOMContentLoaded', () => {
            this.updateProgressOnSectionChange();
            this.markCurrentSection();
        });

        // Escuchar cambios en la navegación
        this.setupNavigationListener();
    }

    loadProgress() {
        const savedProgress = localStorage.getItem(this.storageKey);
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            this.updateProgressDisplay(progress);
        }
    }

    saveProgress() {
        const progress = this.getCurrentProgress();
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    }

    getCurrentProgress() {
        const progress = {};
        this.sections.forEach(section => {
            const statusElement = document.querySelector(`[data-section="${section}"]`);
            if (statusElement) {
                progress[section] = statusElement.textContent === '✅';
            }
        });
        return progress;
    }

    updateProgressDisplay(progress) {
        let completedSections = 0;
        
        this.sections.forEach(section => {
            const statusElement = document.querySelector(`[data-section="${section}"]`);
            if (statusElement) {
                if (progress[section]) {
                    statusElement.textContent = '✅';
                    completedSections++;
                } else {
                    statusElement.textContent = '⭕';
                }
            }
        });

        this.updateProgressBar(completedSections);
    }

    updateProgressBar(completedSections) {
        const totalSections = this.sections.length;
        const percentage = Math.round((completedSections / totalSections) * 100);
        
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${percentage}% completado`;
        }
    }

    markSectionAsCompleted(sectionId) {
        const statusElement = document.querySelector(`[data-section="${sectionId}"]`);
        if (statusElement && statusElement.textContent !== '✅') {
            statusElement.textContent = '✅';
            this.saveProgress();
            
            // Actualizar barra de progreso
            const progress = this.getCurrentProgress();
            const completedSections = Object.values(progress).filter(Boolean).length;
            this.updateProgressBar(completedSections);
            
            // Mostrar notificación
            this.showCompletionNotification(sectionId);
        }
    }

    markCurrentSection() {
        const activePane = document.querySelector('.content-pane.active');
        if (activePane) {
            const sectionId = activePane.id;
            if (sectionId && this.sections.includes(sectionId)) {
                // Marcar como visitada (no necesariamente completada)
                this.markSectionAsVisited(sectionId);
            }
        }
    }

    markSectionAsVisited(sectionId) {
        const statusElement = document.querySelector(`[data-section="${sectionId}"]`);
        if (statusElement && statusElement.textContent === '⭕') {
            statusElement.textContent = '👁️';
        }
    }

    updateProgressOnSectionChange() {
        // Observer para detectar cambios en las secciones activas
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('content-pane')) {
                        if (target.classList.contains('active')) {
                            this.markCurrentSection();
                        }
                    }
                }
            });
        });

        // Observar todas las secciones de contenido
        document.querySelectorAll('.content-pane').forEach(pane => {
            observer.observe(pane, { attributes: true });
        });
    }

    setupNavigationListener() {
        // Escuchar clics en los enlaces del sidebar
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const targetSection = link.getAttribute('data-target');
                if (targetSection) {
                    // Marcar sección actual como visitada
                    setTimeout(() => {
                        this.markSectionAsVisited(targetSection);
                    }, 100);
                }
            });
        });
    }

    showCompletionNotification(sectionId) {
        // Crear notificación sutil
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
        notification.textContent = `✅ Sección "${this.getSectionName(sectionId)}" completada`;
        
        document.body.appendChild(notification);
        
        // Animar entrada
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
        }, 2000);
        
        // Eliminar después de la animación
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 2500);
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

    // Métodos para actividades específicas
    markActivityCompleted(activityId) {
        const progress = this.getCurrentProgress();
        progress[`${activityId}_completed`] = true;
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    }

    isActivityCompleted(activityId) {
        const savedProgress = localStorage.getItem(this.storageKey);
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            return progress[`${activityId}_completed`] || false;
        }
        return false;
    }

    // Resetear progreso
    resetProgress() {
        if (confirm('¿Estás seguro de que quieres reiniciar tu progreso?')) {
            localStorage.removeItem(this.storageKey);
            location.reload();
        }
    }
}

// Inicializar el gestor de progreso
const progressManager = new ProgressManager();

// Hacer disponible globalmente para otros scripts
window.progressManager = progressManager;
