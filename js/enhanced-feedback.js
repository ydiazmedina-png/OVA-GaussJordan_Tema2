// Sistema mejorado de feedback para actividades
class EnhancedFeedbackManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupEnhancedFeedback();
        this.createFeedbackStyles();
        this.setupActivityTracking();
    }

    setupEnhancedFeedback() {
        // Mejorar feedback para Actividad 1 (Sistema de ecuaciones)
        this.enhanceSystemActivity();
        
        // Mejorar feedback para Actividad 2 (Quiz de matriz)
        this.enhanceMatrixActivity();
        
        // Mejorar feedback para simulador
        this.enhanceSimulatorActivity();
    }

    enhanceSystemActivity() {
        const checkSystemBtn = document.getElementById("check-system-btn");
        if (!checkSystemBtn) return;

        // Reemplazar el event listener existente
        checkSystemBtn.replaceWith(checkSystemBtn.cloneNode(true));
        const newBtn = document.getElementById("check-system-btn");
        
        newBtn.addEventListener("click", () => {
            const x = Number(document.getElementById("sol-x").value);
            const y = Number(document.getElementById("sol-y").value);
            const z = Number(document.getElementById("sol-z").value);
            
            const result = document.getElementById("system-result");
            
            // Validar que se hayan ingresado valores
            if (isNaN(x) || isNaN(y) || isNaN(z)) {
                this.showEnhancedFeedback(result, 'error', {
                    title: '❌ Datos incompletos',
                    message: 'Por favor, ingresa valores numéricos para x, y y z.',
                    hints: ['Todos los campos deben tener un número', 'Usa valores enteros o decimales'],
                    showHint: true
                });
                return;
            }

            // solución real: x=1, y=2, z=3
            if (x === 1 && y === 2 && z === 3) {
                this.showEnhancedFeedback(result, 'success', {
                    title: '🎉 ¡Excelente!',
                    message: 'Has encontrado la solución correcta: x=1, y=2, z=3.',
                    explanation: 'Esta solución satisface las tres ecuaciones del sistema.',
                    showNextStep: true
                });
                
                // Marcar actividad como completada
                this.markActivityCompleted('system-solving');
            } else {
                // Análisis del error para dar pistas específicas
                const feedback = this.analyzeSystemError(x, y, z);
                this.showEnhancedFeedback(result, 'error', feedback);
            }
        });
    }

    analyzeSystemError(x, y, z) {
        // Verificar cada ecuación para dar pistas específicas
        const eq1 = x + y + z; // debería ser 6
        const eq2 = 2*x - y + z; // debería ser 3
        const eq3 = x + 2*y - z; // debería ser 3
        
        const errors = [];
        const hints = [];
        
        if (eq1 !== 6) {
            errors.push(`Ecuación 1: ${x} + ${y} + ${z} = ${eq1} (debe ser 6)`);
            if (eq1 > 6) {
                hints.push('La suma de tus variables es muy grande para la primera ecuación');
            } else {
                hints.push('La suma de tus variables es muy pequeña para la primera ecuación');
            }
        }
        
        if (eq2 !== 3) {
            errors.push(`Ecuación 2: 2×${x} - ${y} + ${z} = ${eq2} (debe ser 3)`);
            if (eq2 > 3) {
                hints.push('Revisa el cálculo 2x - y + z, el resultado es muy grande');
            } else {
                hints.push('Revisa el cálculo 2x - y + z, el resultado es muy pequeño');
            }
        }
        
        if (eq3 !== 3) {
            errors.push(`Ecuación 3: ${x} + 2×${y} - ${z} = ${eq3} (debe ser 3)`);
            if (eq3 > 3) {
                hints.push('Revisa el cálculo x + 2y - z, el resultado es muy grande');
            } else {
                hints.push('Revisa el cálculo x + 2y - z, el resultado es muy pequeño');
            }
        }
        
        // Sugerencia basada en qué ecuaciones están más cerca
        const correctCount = [eq1 === 6, eq2 === 3, eq3 === 3].filter(Boolean).length;
        
        let encouragement = '';
        if (correctCount === 2) {
            encouragement = '¡Casi lo tienes! Solo una ecuación está incorrecta.';
        } else if (correctCount === 1) {
            encouragement = 'Buen progreso. Una ecuación es correcta.';
        } else {
            encouragement = 'Sigue intentando. Revisa tus cálculos cuidadosamente.';
        }
        
        return {
            title: '🤔 Revisa tus cálculos',
            message: encouragement,
            errors: errors,
            hints: hints,
            showHint: true,
            showStepByStep: true
        };
    }

    enhanceMatrixActivity() {
        const checkMatrixBtn = document.getElementById("check-matrix-btn");
        if (!checkMatrixBtn) return;

        // Reemplazar el event listener existente
        checkMatrixBtn.replaceWith(checkMatrixBtn.cloneNode(true));
        const newBtn = document.getElementById("check-matrix-btn");
        
        newBtn.addEventListener("click", () => {
            const selected = document.querySelector(".quiz-option.selected");
            const result = document.getElementById("matrix-result");
            
            if (!selected) {
                this.showEnhancedFeedback(result, 'warning', {
                    title: '⚠️ Selección requerida',
                    message: 'Por favor, selecciona una opción antes de verificar.',
                    hints: ['Haz clic en una de las opciones para seleccionarla'],
                    showHint: true
                });
                return;
            }

            const correctMatrix = "(5x + 3y − z = −1), (y + z = 4), (2x + 4z = 1)";
            
            if (selected.textContent === correctMatrix) {
                this.showEnhancedFeedback(result, 'success', {
                    title: '🎯 ¡Perfecto!',
                    message: 'Has identificado correctamente el sistema correspondiente a la matriz.',
                    explanation: 'Los coeficientes de la matriz se corresponden exactamente con las ecuaciones seleccionadas.',
                    showNextStep: true
                });
                
                this.markActivityCompleted('matrix-identification');
            } else {
                // Análisis del error para la matriz
                const feedback = this.analyzeMatrixError(selected.textContent, correctMatrix);
                this.showEnhancedFeedback(result, 'error', feedback);
            }
        });
    }

    analyzeMatrixError(selected, correct) {
        const matrix = [
            [5, 3, -1],
            [0, 1, 1],
            [2, 0, 4]
        ];
        
        const hints = [
            'Revisa los coeficientes de cada fila',
            'La primera fila: 5x + 3y - 1z',
            'La segunda fila: 0x + 1y + 1z (simplemente y + z)',
            'La tercera fila: 2x + 0y + 4z (simplemente 2x + 4z)'
        ];
        
        return {
            title: '🔍 Analiza la matriz con atención',
            message: 'La opción seleccionada no corresponde a los coeficientes de la matriz.',
            hints: hints,
            showHint: true,
            showMatrixAnalysis: true,
            matrix: matrix
        };
    }

    enhanceSimulatorActivity() {
        // Mejorar feedback para el simulador de Gauss-Jordan
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList') {
                    this.addSimulatorHints();
                }
            });
        });

        const simulator = document.getElementById("gauss-simulator");
        if (simulator) {
            observer.observe(simulator, { childList: true, subtree: true });
        }
    }

    addSimulatorHints() {
        // Añadir botón de ayuda al simulador
        const simulatorContainer = document.querySelector('#gauss-simulator .bg-white');
        if (simulatorContainer && !simulatorContainer.querySelector('.simulator-help-btn')) {
            const helpBtn = document.createElement('button');
            helpBtn.className = 'simulator-help-btn bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors';
            helpBtn.innerHTML = '💡 Pista';
            helpBtn.onclick = () => this.showSimulatorHint();
            
            const controlsDiv = simulatorContainer.querySelector('.flex.flex-wrap.gap-3');
            if (controlsDiv) {
                controlsDiv.appendChild(helpBtn);
            }
        }
    }

    showSimulatorHint() {
        const hints = [
            'Comienza convirtiendo el primer elemento de la primera fila en 1',
            'Usa operaciones elementales: intercambiar filas, multiplicar por escalar, sumar/restar filas',
            'Trabaja de arriba hacia abajo, luego de abajo hacia arriba',
            'El objetivo es obtener la matriz identidad: [1 0 0 | x], [0 1 0 | y], [0 0 1 | z]'
        ];
        
        const randomHint = hints[Math.floor(Math.random() * hints.length)];
        this.showNotification(randomHint, 'info');
    }

    showEnhancedFeedback(container, type, feedback) {
        // Limpiar feedback anterior
        container.innerHTML = '';
        container.className = 'enhanced-feedback-container';
        
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = `enhanced-feedback enhanced-feedback-${type}`;
        
        let html = `
            <div class="feedback-header">
                <h4 class="feedback-title">${feedback.title}</h4>
                <p class="feedback-message">${feedback.message}</p>
            </div>
        `;
        
        if (feedback.explanation) {
            html += `<div class="feedback-explanation">${feedback.explanation}</div>`;
        }
        
        if (feedback.errors && feedback.errors.length > 0) {
            html += `
                <div class="feedback-errors">
                    <h5>Errores detectados:</h5>
                    <ul>
                        ${feedback.errors.map(error => `<li>${error}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        if (feedback.hints && feedback.hints.length > 0) {
            html += `
                <div class="feedback-hints">
                    <h5>💡 Pistas:</h5>
                    <ul>
                        ${feedback.hints.map(hint => `<li>${hint}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        if (feedback.showMatrixAnalysis) {
            html += this.createMatrixAnalysisHTML(feedback.matrix);
        }
        
        if (feedback.showStepByStep) {
            html += `
                <button class="feedback-btn feedback-btn-hint" onclick="enhancedFeedback.showStepByStepHint()">
                    📝 Ver paso a paso
                </button>
            `;
        }
        
        if (feedback.showNextStep) {
            html += `
                <button class="feedback-btn feedback-btn-next" onclick="enhancedFeedback.goToNextActivity()">
                    Siguiente actividad →
                </button>
            `;
        }
        
        feedbackDiv.innerHTML = html;
        container.appendChild(feedbackDiv);
        
        // Animar entrada
        setTimeout(() => {
            feedbackDiv.classList.add('show');
        }, 10);
    }

    createMatrixAnalysisHTML(matrix) {
        return `
            <div class="matrix-analysis">
                <h5>📊 Análisis de la matriz:</h5>
                <div class="matrix-display">
                    <table class="matrix-table">
                        <tr>
                            ${matrix[0].map(val => `<td>${val}</td>`).join('')}
                        </tr>
                        <tr>
                            ${matrix[1].map(val => `<td>${val}</td>`).join('')}
                        </tr>
                        <tr>
                            ${matrix[2].map(val => `<td>${val}</td>`).join('')}
                        </tr>
                    </table>
                </div>
                <p class="matrix-explanation">
                    Cada fila representa una ecuación: ax + by + cz = d
                </p>
            </div>
        `;
    }

    showStepByStepHint() {
        const steps = [
            'Paso 1: Identifica las variables y coeficientes en cada ecuación',
            'Paso 2: Sustituye tus valores en cada ecuación',
            'Paso 3: Calcula cada lado de la ecuación',
            'Paso 4: Compara con el resultado esperado',
            'Paso 5: Ajusta tus valores hasta que todas las ecuaciones se cumplan'
        ];
        
        let stepHTML = '<div class="step-by-step-hint"><h5>📋 Guía paso a paso:</h5><ol>';
        steps.forEach(step => {
            stepHTML += `<li>${step}</li>`;
        });
        stepHTML += '</ol></div>';
        
        this.showNotification(stepHTML, 'info', 5000);
    }

    goToNextActivity() {
        // Navegar a la siguiente actividad
        const activities = document.querySelectorAll('#activities-container > div');
        const currentActivity = document.querySelector('.enhanced-feedback').closest('#activities-container > div');
        
        if (currentActivity && activities.length > 0) {
            const currentIndex = Array.from(activities).indexOf(currentActivity);
            if (currentIndex < activities.length - 1) {
                activities[currentIndex + 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    markActivityCompleted(activityId) {
        // Marcar actividad como completada en el sistema de progreso
        if (window.progressManager) {
            window.progressManager.markActivityCompleted(activityId);
        }
        
        // Mostrar notificación de progreso
        this.showNotification('🎉 Actividad completada', 'success');
    }

    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `enhanced-notification enhanced-notification-${type}`;
        
        if (message.includes('<')) {
            notification.innerHTML = message;
        } else {
            notification.textContent = message;
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }

    setupActivityTracking() {
        // Rastrear el tiempo que el usuario pasa en cada actividad
        const activities = document.querySelectorAll('#activities-container > div');
        const activityObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activityId = entry.target.querySelector('h3')?.textContent;
                    if (activityId) {
                        console.log(`Usuario viendo: ${activityId}`);
                    }
                }
            });
        });
        
        activities.forEach(activity => {
            activityObserver.observe(activity);
        });
    }

    createFeedbackStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .enhanced-feedback-container {
                margin-top: 1rem;
            }
            
            .enhanced-feedback {
                border-radius: 8px;
                padding: 1rem;
                border-left: 4px solid;
                animation: slideInUp 0.3s ease;
                transform: translateY(0);
                opacity: 0;
            }
            
            .enhanced-feedback.show {
                opacity: 1;
                transform: translateY(0);
            }
            
            .enhanced-feedback-success {
                background: linear-gradient(135deg, #f0fdf4, #dcfce7);
                border-color: #22c55e;
                color: #166534;
            }
            
            .enhanced-feedback-error {
                background: linear-gradient(135deg, #fef2f2, #fee2e2);
                border-color: #ef4444;
                color: #991b1b;
            }
            
            .enhanced-feedback-warning {
                background: linear-gradient(135deg, #fffbeb, #fef3c7);
                border-color: #f59e0b;
                color: #92400e;
            }
            
            .enhanced-feedback-info {
                background: linear-gradient(135deg, #eff6ff, #dbeafe);
                border-color: #3b82f6;
                color: #1e40af;
            }
            
            .feedback-title {
                font-size: 1.1rem;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }
            
            .feedback-message {
                margin-bottom: 0.75rem;
                line-height: 1.5;
            }
            
            .feedback-explanation {
                background: rgba(255, 255, 255, 0.7);
                padding: 0.5rem;
                border-radius: 4px;
                margin: 0.5rem 0;
                font-size: 0.9rem;
            }
            
            .feedback-errors, .feedback-hints {
                margin: 0.75rem 0;
            }
            
            .feedback-errors h5, .feedback-hints h5 {
                font-weight: 600;
                margin-bottom: 0.5rem;
                color: inherit;
            }
            
            .feedback-errors ul, .feedback-hints ul {
                margin: 0;
                padding-left: 1.2rem;
            }
            
            .feedback-errors li, .feedback-hints li {
                margin-bottom: 0.25rem;
                line-height: 1.4;
            }
            
            .feedback-btn {
                margin: 0.5rem 0.5rem 0 0;
                padding: 0.5rem 1rem;
                border: none;
                border-radius: 6px;
                font-size: 0.9rem;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            
            .feedback-btn-hint {
                background: #3b82f6;
                color: white;
            }
            
            .feedback-btn-hint:hover {
                background: #2563eb;
                transform: translateY(-1px);
            }
            
            .feedback-btn-next {
                background: #22c55e;
                color: white;
            }
            
            .feedback-btn-next:hover {
                background: #16a34a;
                transform: translateY(-1px);
            }
            
            .matrix-analysis {
                background: rgba(255, 255, 255, 0.8);
                padding: 0.75rem;
                border-radius: 6px;
                margin: 0.75rem 0;
            }
            
            .matrix-display {
                margin: 0.5rem 0;
            }
            
            .matrix-table {
                border-collapse: collapse;
                margin: 0 auto;
            }
            
            .matrix-table td {
                border: 1px solid #d1d5db;
                padding: 0.5rem;
                text-align: center;
                min-width: 2rem;
                background: rgba(255, 255, 255, 0.9);
            }
            
            .matrix-explanation {
                font-size: 0.85rem;
                font-style: italic;
                margin-top: 0.5rem;
                color: #6b7280;
            }
            
            .enhanced-notification {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                max-width: 400px;
                opacity: 0;
                transition: all 0.3s ease;
            }
            
            .enhanced-notification.show {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
            
            .enhanced-notification-success {
                background: #22c55e;
                color: white;
            }
            
            .enhanced-notification-error {
                background: #ef4444;
                color: white;
            }
            
            .enhanced-notification-warning {
                background: #f59e0b;
                color: white;
            }
            
            .enhanced-notification-info {
                background: #3b82f6;
                color: white;
            }
            
            .step-by-step-hint {
                background: white;
                padding: 1rem;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            
            .step-by-step-hint ol {
                margin: 0.5rem 0 0 1.2rem;
            }
            
            .step-by-step-hint li {
                margin-bottom: 0.5rem;
                line-height: 1.4;
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            /* Modo oscuro */
            .dark-mode .enhanced-feedback-success {
                background: linear-gradient(135deg, #14532d, #166534);
                border-color: #22c55e;
                color: #86efac;
            }
            
            .dark-mode .enhanced-feedback-error {
                background: linear-gradient(135deg, #450a0a, #7f1d1d);
                border-color: #ef4444;
                color: #fca5a5;
            }
            
            .dark-mode .enhanced-feedback-warning {
                background: linear-gradient(135deg, #451a03, #78350f);
                border-color: #f59e0b;
                color: #fbbf24;
            }
            
            .dark-mode .enhanced-feedback-info {
                background: linear-gradient(135deg, #1e3a8a, #1e40af);
                border-color: #3b82f6;
                color: #93c5fd;
            }
            
            .dark-mode .feedback-explanation {
                background: rgba(30, 41, 59, 0.7);
            }
            
            .dark-mode .matrix-analysis {
                background: rgba(30, 41, 59, 0.8);
                color: #f1f5f9;
            }
            
            .dark-mode .matrix-table td {
                background: rgba(51, 65, 85, 0.9);
                border-color: #64748b;
                color: #f1f5f9;
            }
            
            .dark-mode .step-by-step-hint {
                background: #1e293b;
                color: #f1f5f9;
            }
        `;
        document.head.appendChild(style);
    }
}

// Inicializar el gestor de feedback mejorado
const enhancedFeedback = new EnhancedFeedbackManager();

// Hacer disponible globalmente
window.enhancedFeedback = enhancedFeedback;
