// Easter Egg: Type "malawi" to reveal special effects
class MalawiEasterEgg {
    constructor() {
        this.sequence = [];
        this.targetSequence = ['m', 'a', 'l', 'a', 'w', 'i'];
        this.active = false;
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            // Only listen to letters
            if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
                this.sequence.push(e.key.toLowerCase());
                
                // Keep only last 6 characters
                if (this.sequence.length > 6) {
                    this.sequence.shift();
                }
                
                // Check if sequence matches "malawi"
                if (this.checkSequence()) {
                    this.activate();
                }
            }
        });
    }

    checkSequence() {
        if (this.sequence.length < 6) return false;
        
        const lastSix = this.sequence.slice(-6);
        return lastSix.join('') === 'malawi';
    }

    activate() {
        if (this.active) return;
        this.active = true;
        
        // Create Malawi pattern overlay
        this.createOverlay();
        
        // Add special effects
        this.addEffects();
        
        // Show celebration message
        this.showMessage();
        
        // Reset after 5 seconds
        setTimeout(() => {
            this.deactivate();
        }, 5000);
    }

    createOverlay() {
        const overlay = document.createElement('div');
        overlay.id = 'malawi-easter-egg';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(45deg, 
                rgba(0, 0, 0, 0.1) 25%, 
                rgba(206, 17, 38, 0.05) 25%, 
                rgba(206, 17, 38, 0.05) 50%, 
                rgba(0, 0, 0, 0.1) 50%, 
                rgba(0, 0, 0, 0.1) 75%, 
                rgba(0, 165, 81, 0.05) 75%, 
                rgba(0, 165, 81, 0.05) 100%
            );
            background-size: 100px 100px;
            opacity: 0;
            animation: fadeIn 0.5s ease forwards;
            pointer-events: none;
            z-index: 9998;
        `;
        document.body.appendChild(overlay);
    }

    addEffects() {
        // Add keyframes for effects
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 0.3; }
            }
            
            @keyframes malawiPulse {
                0%, 100% { 
                    box-shadow: 0 0 20px rgba(206, 17, 38, 0.5),
                               0 0 40px rgba(0, 165, 81, 0.3),
                               0 0 60px rgba(0, 0, 0, 0.2);
                }
                50% { 
                    box-shadow: 0 0 40px rgba(206, 17, 38, 0.7),
                               0 0 60px rgba(0, 165, 81, 0.5),
                               0 0 80px rgba(0, 0, 0, 0.3);
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add pulse animation to hero title
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.style.animation = 'malawiPulse 1s ease 3';
        }
        
        // Change color accents temporarily to Malawi flag colors
        const root = document.documentElement;
        const originalAccent = getComputedStyle(root).getPropertyValue('--color-accent').trim();
        
        root.style.setProperty('--color-accent', '#CE1126'); // Malawi red
        root.style.setProperty('--color-accent-2', '#00A551'); // Malawi green
        
        setTimeout(() => {
            root.style.setProperty('--color-accent', originalAccent);
            root.style.setProperty('--color-accent-2', '#10B981');
        }, 3000);
        
        // Add confetti effect with Malawi colors
        this.createConfetti();
    }

    createConfetti() {
        const colors = ['#CE1126', '#00A551', '#000000', '#F59E0B', '#FFFFFF']; // Malawi flag colors
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 2px;
                top: -10px;
                left: ${Math.random() * 100}vw;
                opacity: 0.7;
                z-index: 9999;
                pointer-events: none;
            `;
            document.body.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                {
                    transform: `translate(0, 0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: 2000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }

    showMessage() {
        const message = document.createElement('div');
        message.id = 'malawi-message';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(20px);
            color: #CE1126;
            padding: var(--space-lg);
            border-radius: var(--radius-lg);
            border: 2px solid #CE1126;
            font-family: var(--font-heading);
            font-size: 2rem;
            font-weight: 700;
            text-align: center;
            z-index: 9999;
            opacity: 0;
            animation: zoomIn 0.5s ease forwards;
            box-shadow: 0 0 50px rgba(206, 17, 38, 0.5);
        `;
        message.innerHTML = `
            <div>🇲🇼 MALAWI DIGITAL RISING! 🇲🇼</div>
            <div style="font-size: 1rem; margin-top: var(--space-sm); color: #00A551;">
                Building Malawi's Digital Future
            </div>
        `;
        
        document.body.appendChild(message);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            message.style.animation = 'zoomOut 0.5s ease forwards';
            setTimeout(() => message.remove(), 500);
        }, 3000);
    }

    deactivate() {
        this.active = false;
        this.sequence = [];
        
        // Remove overlay
        const overlay = document.getElementById('malawi-easter-egg');
        if (overlay) {
            overlay.style.animation = 'fadeOut 0.5s ease forwards';
            setTimeout(() => overlay.remove(), 500);
        }
        
        // Remove any remaining confetti
        document.querySelectorAll('div[style*="background: #CE1126"], div[style*="background: #00A551"]').forEach(el => {
            if (el.id !== 'malawi-message') el.remove();
        });
    }
}

// Initialize Easter egg when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MalawiEasterEgg();
});