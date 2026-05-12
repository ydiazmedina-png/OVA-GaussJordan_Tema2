// Sistema de modo oscuro
class DarkModeManager {
    constructor() {
        this.storageKey = 'ova_dark_mode';
        this.darkModeClass = 'dark-mode';
        this.init();
    }

    init() {
        this.loadDarkMode();
        this.createDarkModeToggle();
        this.setupDarkModeStyles();
        
        // Aplicar modo oscuro inmediatamente si está guardado
        if (this.isDarkModeEnabled()) {
            this.enableDarkMode(false);
        }
    }

    loadDarkMode() {
        const savedMode = localStorage.getItem(this.storageKey);
        return savedMode === 'true';
    }

    saveDarkMode(isDark) {
        localStorage.setItem(this.storageKey, isDark.toString());
    }

    isDarkModeEnabled() {
        return document.body.classList.contains(this.darkModeClass);
    }

    toggleDarkMode() {
        if (this.isDarkModeEnabled()) {
            this.disableDarkMode();
        } else {
            this.enableDarkMode();
        }
    }

    enableDarkMode(animate = true) {
        document.body.classList.add(this.darkModeClass);
        this.saveDarkMode(true);
        
        if (animate) {
            this.showModeChangeNotification('Modo oscuro activado');
        }
        
        this.updateToggleButton(true);
    }

    disableDarkMode(animate = true) {
        document.body.classList.remove(this.darkModeClass);
        this.saveDarkMode(false);
        
        if (animate) {
            this.showModeChangeNotification('Modo claro activado');
        }
        
        this.updateToggleButton(false);
    }

    createDarkModeToggle() {
        const toggleContainer = document.createElement('div');
        toggleContainer.className = 'fixed top-4 right-4 z-40 flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg shadow-lg transition-all duration-300';
        toggleContainer.id = 'dark-mode-toggle-container';
        
        toggleContainer.innerHTML = `
            <span class="text-sm font-medium text-slate-600 dark:text-slate-300">🌞</span>
            <button id="dark-mode-toggle" class="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-300 dark:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2" role="switch" aria-checked="false">
                <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1 dark:translate-x-6"></span>
            </button>
            <span class="text-sm font-medium text-slate-600 dark:text-slate-300">🌙</span>
        `;
        
        document.body.appendChild(toggleContainer);
        
        // Event listener
        const toggle = document.getElementById('dark-mode-toggle');
        toggle.addEventListener('click', () => this.toggleDarkMode());
        
        // Actualizar estado inicial
        this.updateToggleButton(this.loadDarkMode());
    }

    updateToggleButton(isDark) {
        const toggle = document.getElementById('dark-mode-toggle');
        const container = document.getElementById('dark-mode-toggle-container');
        
        if (toggle) {
            toggle.setAttribute('aria-checked', isDark.toString());
        }
        
        if (container) {
            if (isDark) {
                container.classList.add('dark');
            } else {
                container.classList.remove('dark');
            }
        }
    }

    setupDarkModeStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* Variables CSS para modo oscuro */
            :root {
                --bg-primary: 248 250 252;
                --bg-secondary: 255 255 255;
                --text-primary: 15 23 42;
                --text-secondary: 71 85 105;
                --border-color: 226 232 240;
                --sidebar-bg: 255 255 255;
                --shadow-color: 0 1 3px rgba(0, 0, 0, 0.1);
            }
            
            .dark-mode {
                --bg-primary: 15 23 42;
                --bg-secondary: 30 41 59;
                --text-primary: 248 250 252;
                --text-secondary: 148 163 184;
                --border-color: 51 65 85;
                --sidebar-bg: 30 41 59;
                --shadow-color: 0 1 3px rgba(0, 0, 0, 0.3);
            }
            
            /* Transición suave para modo oscuro */
            * {
                transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
            }
            
            /* Estilos modo oscuro */
            .dark-mode body {
                background-color: rgb(var(--bg-primary));
                color: rgb(var(--text-primary));
            }
            
            .dark-mode .bg-slate-50 {
                background-color: rgb(var(--bg-primary)) !important;
            }
            
            .dark-mode .bg-gray-50 {
                background-color: rgb(var(--bg-primary)) !important;
            }
            
            .dark-mode .bg-white {
                background-color: rgb(var(--bg-secondary)) !important;
            }
            
            .dark-mode aside {
                background-color: rgb(var(--sidebar-bg)) !important;
                border-right: 1px solid rgb(var(--border-color)) !important;
            }
            
            .dark-mode .sidebar-link {
                color: rgb(var(--text-secondary)) !important;
            }
            
            .dark-mode .sidebar-link.active,
            .dark-mode .sidebar-link:hover {
                background-color: rgba(34, 197, 94, 0.1) !important;
                color: #22c55e !important;
            }
            
            .dark-mode .text-slate-700 {
                color: rgb(var(--text-primary)) !important;
            }
            
            .dark-mode .text-slate-600 {
                color: rgb(var(--text-secondary)) !important;
            }
            
            .dark-mode .text-slate-500 {
                color: rgb(var(--text-secondary)) !important;
            }
            
            .dark-mode .shadow-lg {
                box-shadow: var(--shadow-color) !important;
            }
            
            .dark-mode .border-t-2 {
                border-color: rgb(var(--border-color)) !important;
            }
            
            .dark-mode .content-pane {
                background-color: rgb(var(--bg-primary)) !important;
            }
            
            /* Modo oscuro para componentes específicos */
            .dark-mode .video-embed {
                border-color: #22c55e !important;
            }
            
            .dark-mode .lnv-interactive {
                background: rgba(34, 197, 94, 0.1) !important;
                border-color: #22c55e !important;
            }
            
            .dark-mode .lnv-content {
                background: rgb(var(--bg-secondary)) !important;
                border-color: rgba(34, 197, 94, 0.2) !important;
            }
            
            .dark-mode .drag-options-bank {
                background: rgb(var(--bg-primary)) !important;
                border-color: rgb(var(--border-color)) !important;
            }
            
            .dark-mode .draggable-option {
                background: rgba(34, 197, 94, 0.2) !important;
                color: #22c55e !important;
                border-color: #22c55e !important;
            }
            
            .dark-mode .dropzone {
                background: rgba(34, 197, 94, 0.1) !important;
                border-color: #22c55e !important;
            }
            
            .dark-mode .image-modal {
                background-color: rgba(0, 0, 0, 0.9) !important;
            }
            
            .dark-mode .modal-content img {
                border-color: #22c55e !important;
            }
            
            /* Modo oscuro para notificaciones */
            .dark-mode .progress-notification {
                background: linear-gradient(135deg, #16a34a, #15803d) !important;
            }
            
            /* Modo oscuro para botones */
            .dark-mode button {
                background-color: rgb(var(--bg-secondary)) !important;
                color: rgb(var(--text-primary)) !important;
                border-color: rgb(var(--border-color)) !important;
            }
            
            .dark-mode .bg-green-600 {
                background-color: #16a34a !important;
            }
            
            .dark-mode .hover\\:bg-green-700:hover {
                background-color: #15803d !important;
            }
            
            /* Modo oscuro para inputs */
            .dark-mode input,
            .dark-mode textarea,
            .dark-mode select {
                background-color: rgb(var(--bg-secondary)) !important;
                color: rgb(var(--text-primary)) !important;
                border-color: rgb(var(--border-color)) !important;
            }
            
            /* Modo oscuro para el header móvil */
            .dark-mode .md\\:hidden.mb-6 {
                background-color: rgb(var(--sidebar-bg)) !important;
                border-bottom: 1px solid rgb(var(--border-color)) !important;
            }
            
            /* Ajustes para el toggle de modo oscuro */
            #dark-mode-toggle-container {
                backdrop-filter: blur(10px);
            }
            
            .dark-mode #dark-mode-toggle-container {
                background-color: rgba(30, 41, 59, 0.9) !important;
                border: 1px solid rgb(var(--border-color)) !important;
            }
        `;
        
        document.head.appendChild(style);
    }

    showModeChangeNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-slate-800 dark:bg-slate-700 text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300';
        notification.innerHTML = `
            <div class="flex items-center gap-2">
                <span>🌓</span>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
        }, 2000);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 2500);
    }

    // Método para verificar preferencias del sistema
    checkSystemPreference() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return true;
        }
        return false;
    }

    // Método para sincronizar con preferencias del sistema
    syncWithSystemPreference() {
        const systemPrefersDark = this.checkSystemPreference();
        const userHasPreference = localStorage.getItem(this.storageKey) !== null;
        
        if (!userHasPreference) {
            if (systemPrefersDark) {
                this.enableDarkMode(false);
            } else {
                this.disableDarkMode(false);
            }
        }
    }
}

// Inicializar el gestor de modo oscuro
const darkModeManager = new DarkModeManager();

// Hacer disponible globalmente
window.darkModeManager = darkModeManager;
