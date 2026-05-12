// Sistema de bookmarks para páginas importantes
class BookmarkManager {
    constructor() {
        this.storageKey = 'ova_bookmarks';
        this.bookmarks = [];
        this.init();
    }

    init() {
        this.loadBookmarks();
        this.createBookmarkButton();
        this.createBookmarksPanel();
        this.setupBookmarkStyles();
    }

    loadBookmarks() {
        const savedBookmarks = localStorage.getItem(this.storageKey);
        if (savedBookmarks) {
            this.bookmarks = JSON.parse(savedBookmarks);
        }
    }

    saveBookmarks() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.bookmarks));
        this.updateBookmarksPanel();
        this.updateBookmarkButton();
    }

    getCurrentSectionInfo() {
        const activeSection = document.querySelector('.content-pane.active');
        if (!activeSection) return null;

        const sectionId = activeSection.id;
        const sectionTitle = activeSection.querySelector('h2')?.textContent || sectionId;
        const sectionIcon = this.getSectionIcon(sectionId);

        return {
            id: sectionId,
            title: sectionTitle,
            icon: sectionIcon,
            url: window.location.href,
            timestamp: new Date().toISOString(),
            scrollPosition: window.pageYOffset
        };
    }

    getSectionIcon(sectionId) {
        const icons = {
            'introduccion': '🚀',
            'objetivos': '🎯',
            'contenido': '📚',
            'actividades': '✍️',
            'evaluacion': '✔️',
            'recursos': '📖',
            'bibliografia': '📚'
        };
        return icons[sectionId] || '📄';
    }

    addBookmark() {
        const sectionInfo = this.getCurrentSectionInfo();
        if (!sectionInfo) {
            this.showNotification('No hay ninguna sección activa para marcar', 'error');
            return;
        }

        // Verificar si ya existe un bookmark para esta sección
        const existingBookmark = this.bookmarks.find(b => b.id === sectionInfo.id);
        if (existingBookmark) {
            this.showNotification('Esta sección ya está marcada', 'warning');
            return;
        }

        this.bookmarks.push(sectionInfo);
        this.saveBookmarks();
        this.showNotification(`Sección "${sectionInfo.title}" marcada como importante`, 'success');
    }

    removeBookmark(sectionId) {
        const index = this.bookmarks.findIndex(b => b.id === sectionId);
        if (index !== -1) {
            const removedBookmark = this.bookmarks[index];
            this.bookmarks.splice(index, 1);
            this.saveBookmarks();
            this.showNotification(`Bookmark eliminado: ${removedBookmark.title}`, 'info');
        }
    }

    navigateToBookmark(sectionId, scrollPosition = 0) {
        const link = document.querySelector(`[data-target="${sectionId}"]`);
        if (link) {
            link.click();
            
            // Restaurar posición de scroll si existe
            setTimeout(() => {
                if (scrollPosition > 0) {
                    window.scrollTo(0, scrollPosition);
                }
            }, 100);
        }
    }

    createBookmarkButton() {
        const bookmarkButton = document.createElement('button');
        bookmarkButton.id = 'bookmark-button';
        bookmarkButton.className = 'fixed top-4 left-4 bg-yellow-500 text-white p-3 rounded-full shadow-lg hover:bg-yellow-600 transition-all duration-300 z-40';
        bookmarkButton.innerHTML = '🔖';
        bookmarkButton.title = 'Marcar sección como importante';
        bookmarkButton.setAttribute('aria-label', 'Marcar sección actual como importante');
        
        document.body.appendChild(bookmarkButton);
        
        bookmarkButton.addEventListener('click', () => this.addBookmark());
        
        this.updateBookmarkButton();
    }

    updateBookmarkButton() {
        const button = document.getElementById('bookmark-button');
        const currentSection = this.getCurrentSectionInfo();
        
        if (button && currentSection) {
            const isBookmarked = this.bookmarks.some(b => b.id === currentSection.id);
            
            if (isBookmarked) {
                button.innerHTML = '🔖';
                button.className = 'fixed top-4 left-4 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 z-40';
                button.title = 'Esta sección ya está marcada';
            } else {
                button.innerHTML = '🔖';
                button.className = 'fixed top-4 left-4 bg-yellow-500 text-white p-3 rounded-full shadow-lg hover:bg-yellow-600 transition-all duration-300 z-40';
                button.title = 'Marcar sección como importante';
            }
        }
    }

    createBookmarksPanel() {
        const panel = document.createElement('div');
        panel.id = 'bookmarks-panel';
        panel.className = 'fixed right-0 top-0 h-full w-80 bg-white shadow-2xl transform translate-x-full transition-transform duration-300 z-50 overflow-hidden';
        panel.innerHTML = `
            <div class="h-full flex flex-col">
                <div class="p-4 border-b bg-slate-50">
                    <div class="flex justify-between items-center">
                        <h3 class="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <span>🔖</span>
                            <span>Bookmarks</span>
                        </h3>
                        <button id="close-bookmarks-panel" class="text-slate-500 hover:text-slate-700 text-2xl">&times;</button>
                    </div>
                </div>
                
                <div class="flex-1 overflow-y-auto p-4">
                    <div id="bookmarks-list" class="space-y-3">
                        <!-- Los bookmarks se cargarán aquí -->
                    </div>
                    
                    <div id="no-bookmarks" class="text-center py-8 text-slate-500">
                        <div class="text-4xl mb-2">🔖</div>
                        <p>No hay bookmarks guardados</p>
                        <p class="text-sm mt-2">Usa el botón 🔖 para marcar secciones importantes</p>
                    </div>
                </div>
                
                <div class="p-4 border-t bg-slate-50">
                    <button id="clear-all-bookmarks" class="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors text-sm">
                        Limpiar todos los bookmarks
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        // Event listeners
        document.getElementById('close-bookmarks-panel').addEventListener('click', () => this.hideBookmarksPanel());
        document.getElementById('clear-all-bookmarks').addEventListener('click', () => this.clearAllBookmarks());
        
        // Crear botón para abrir el panel
        this.createBookmarksToggleButton();
        
        // Actualizar contenido inicial
        this.updateBookmarksPanel();
    }

    createBookmarksToggleButton() {
        const toggleButton = document.createElement('button');
        toggleButton.id = 'bookmarks-toggle-button';
        toggleButton.className = 'fixed bottom-4 left-4 bg-slate-700 text-white p-3 rounded-full shadow-lg hover:bg-slate-800 transition-all duration-300 z-40';
        toggleButton.innerHTML = '🔖';
        toggleButton.title = 'Ver bookmarks';
        toggleButton.setAttribute('aria-label', 'Abrir panel de bookmarks');
        
        // Añadir contador de bookmarks
        const badge = document.createElement('span');
        badge.id = 'bookmarks-count';
        badge.className = 'absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center';
        badge.textContent = '0';
        toggleButton.appendChild(badge);
        
        document.body.appendChild(toggleButton);
        
        toggleButton.addEventListener('click', () => this.toggleBookmarksPanel());
        
        this.updateBookmarksCount();
    }

    toggleBookmarksPanel() {
        const panel = document.getElementById('bookmarks-panel');
        if (panel.style.transform === 'translateX(0px)') {
            this.hideBookmarksPanel();
        } else {
            this.showBookmarksPanel();
        }
    }

    showBookmarksPanel() {
        const panel = document.getElementById('bookmarks-panel');
        panel.style.transform = 'translateX(0px)';
    }

    hideBookmarksPanel() {
        const panel = document.getElementById('bookmarks-panel');
        panel.style.transform = 'translateX(100%)';
    }

    updateBookmarksPanel() {
        const bookmarksList = document.getElementById('bookmarks-list');
        const noBookmarks = document.getElementById('no-bookmarks');
        
        if (this.bookmarks.length === 0) {
            bookmarksList.style.display = 'none';
            noBookmarks.style.display = 'block';
        } else {
            bookmarksList.style.display = 'block';
            noBookmarks.style.display = 'none';
            
            bookmarksList.innerHTML = this.bookmarks.map(bookmark => `
                <div class="bookmark-item bg-white border rounded-lg p-3 hover:shadow-md transition-shadow">
                    <div class="flex items-start justify-between">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="text-lg">${bookmark.icon}</span>
                                <h4 class="font-medium text-slate-800">${bookmark.title}</h4>
                            </div>
                            <p class="text-xs text-slate-500">
                                ${this.formatDate(bookmark.timestamp)}
                            </p>
                        </div>
                        <div class="flex gap-1">
                            <button onclick="bookmarkManager.navigateToBookmark('${bookmark.id}', ${bookmark.scrollPosition})" 
                                    class="text-green-600 hover:text-green-700 p-1" title="Ir a bookmark">
                                📍
                            </button>
                            <button onclick="bookmarkManager.removeBookmark('${bookmark.id}')" 
                                    class="text-red-600 hover:text-red-700 p-1" title="Eliminar bookmark">
                                🗑️
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        this.updateBookmarksCount();
    }

    updateBookmarksCount() {
        const badge = document.getElementById('bookmarks-count');
        if (badge) {
            badge.textContent = this.bookmarks.length;
            badge.style.display = this.bookmarks.length > 0 ? 'flex' : 'none';
        }
    }

    clearAllBookmarks() {
        if (confirm('¿Estás seguro de que quieres eliminar todos los bookmarks?')) {
            this.bookmarks = [];
            this.saveBookmarks();
            this.showNotification('Todos los bookmarks han sido eliminados', 'info');
        }
    }

    formatDate(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            return 'Hoy';
        } else if (diffDays === 1) {
            return 'Ayer';
        } else if (diffDays < 7) {
            return `Hace ${diffDays} días`;
        } else {
            return date.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        }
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

    setupBookmarkStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #bookmarks-panel {
                box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
            }
            
            .bookmark-item {
                transition: all 0.2s ease;
            }
            
            .bookmark-item:hover {
                transform: translateX(-4px);
                border-color: #22c55e;
            }
            
            #bookmark-button:hover {
                transform: scale(1.1);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            #bookmarks-toggle-button:hover {
                transform: scale(1.1);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            #bookmarks-count {
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.1);
                }
                100% {
                    transform: scale(1);
                }
            }
            
            /* Modo oscuro */
            .dark-mode #bookmarks-panel {
                background-color: rgb(30 41 59);
                color: rgb(248 250 252);
            }
            
            .dark-mode .bookmark-item {
                background-color: rgb(51 65 85);
                border-color: rgb(71 85 105);
                color: rgb(248 250 252);
            }
            
            .dark-mode #bookmarks-panel .p-4.border-b {
                background-color: rgb(15 23 42);
                border-color: rgb(51 65 85);
            }
            
            .dark-mode #bookmarks-panel .p-4.border-t {
                background-color: rgb(15 23 42);
                border-color: rgb(51 65 85);
            }
        `;
        document.head.appendChild(style);
    }
}

// Inicializar el gestor de bookmarks
const bookmarkManager = new BookmarkManager();

// Hacer disponible globalmente
window.bookmarkManager = bookmarkManager;
