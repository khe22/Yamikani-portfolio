// Skill Wheel Interactive Component
class SkillWheel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.skills = [
            { icon: 'fas fa-code', name: 'Frontend', level: 95, color: '#F59E0B' },
            { icon: 'fas fa-server', name: 'Backend', level: 90, color: '#10B981' },
            { icon: 'fas fa-database', name: 'Database', level: 88, color: '#8B5CF6' },
            { icon: 'fas fa-mobile-alt', name: 'Mobile', level: 85, color: '#EF4444' },
            { icon: 'fas fa-paint-brush', name: 'UI/UX', level: 92, color: '#3B82F6' },
            { icon: 'fas fa-chart-line', name: 'Analytics', level: 87, color: '#F59E0B' },
            { icon: 'fas fa-cloud', name: 'Cloud', level: 88, color: '#10B981' },
            { icon: 'fas fa-shield-alt', name: 'Security', level: 86, color: '#8B5CF6' }
        ];
        this.isAnimating = false;
        this.init();
    }

    init() {
        if (!this.container) return;
        
        this.createWheel();
        this.attachEventListeners();
        this.startAutoRotation();
    }

    createWheel() {
        // Clear container
        this.container.innerHTML = '';
        
        // Create wheel container
        const wheel = document.createElement('div');
        wheel.className = 'skill-wheel';
        wheel.style.cssText = `
            position: relative;
            width: 100%;
            height: 100%;
            animation: wheelSpin 30s linear infinite;
        `;

        // Create center
        const center = document.createElement('div');
        center.className = 'skill-wheel-center';
        center.innerHTML = `
            <div class="center-content">
                <div class="center-icon">
                    <i class="fas fa-cog"></i>
                </div>
                <div class="center-text">SKILLS</div>
            </div>
        `;
        center.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 120px;
            height: 120px;
            background: linear-gradient(135deg, var(--color-dominant), var(--color-secondary));
            border-radius: 50%;
            border: 3px solid var(--color-accent);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
            box-shadow: 0 0 30px rgba(245, 158, 11, 0.3);
        `;

        wheel.appendChild(center);

        // Create skill items
        const radius = 180;
        const centerX = 250;
        const centerY = 250;
        const totalItems = this.skills.length;

        this.skills.forEach((skill, index) => {
            const angle = (index / totalItems) * 2 * Math.PI;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);

            const skillItem = document.createElement('div');
            skillItem.className = 'skill-wheel-item';
            skillItem.dataset.skill = skill.name;
            skillItem.dataset.level = skill.level;
            skillItem.style.cssText = `
                position: absolute;
                left: ${x - 40}px;
                top: ${y - 40}px;
                width: 80px;
                height: 80px;
                background: rgba(30, 41, 59, 0.8);
                backdrop-filter: blur(10px);
                border-radius: 50%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s ease;
                border: 2px solid transparent;
                animation: skillFloat 3s ease-in-out infinite;
                animation-delay: ${index * 0.1}s;
                z-index: 5;
            `;

            skillItem.innerHTML = `
                <div class="skill-icon" style="color: ${skill.color}; font-size: 1.5rem; margin-bottom: 0.25rem;">
                    <i class="${skill.icon}"></i>
                </div>
                <div class="skill-name" style="font-size: 0.75rem; font-weight: 600; color: var(--color-text);">
                    ${skill.name}
                </div>
                <div class="skill-level" style="font-size: 0.625rem; color: ${skill.color}; opacity: 0.8; margin-top: 0.125rem;">
                    ${skill.level}%
                </div>
            `;

            // Hover effects
            skillItem.addEventListener('mouseenter', () => {
                if (this.isAnimating) return;
                
                skillItem.style.transform = 'scale(1.2)';
                skillItem.style.borderColor = skill.color;
                skillItem.style.boxShadow = `0 0 20px ${skill.color}80`;
                skillItem.style.zIndex = '20';
                
                // Highlight corresponding skill bar
                this.highlightSkillBar(skill.name);
                
                // Pause wheel rotation
                wheel.style.animationPlayState = 'paused';
            });

            skillItem.addEventListener('mouseleave', () => {
                skillItem.style.transform = 'scale(1)';
                skillItem.style.borderColor = 'transparent';
                skillItem.style.boxShadow = 'none';
                skillItem.style.zIndex = '5';
                
                // Unhighlight skill bar
                this.unhighlightSkillBar(skill.name);
                
                // Resume wheel rotation
                wheel.style.animationPlayState = 'running';
            });

            // Click to show skill details
            skillItem.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showSkillDetails(skill);
            });

            wheel.appendChild(skillItem);
        });

        // Add glow effect
        const glow = document.createElement('div');
        glow.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 350px;
            height: 350px;
            background: radial-gradient(circle, rgba(245, 158, 11, 0.1), transparent 70%);
            border-radius: 50%;
            z-index: 1;
        `;

        this.container.appendChild(glow);
        this.container.appendChild(wheel);

        // Add keyframes for animations
        this.addKeyframes();
    }

    addKeyframes() {
        // Remove existing style if any
        const existingStyle = document.getElementById('skill-wheel-animations');
        if (existingStyle) existingStyle.remove();

        const style = document.createElement('style');
        style.id = 'skill-wheel-animations';
        style.textContent = `
            @keyframes wheelSpin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            @keyframes skillFloat {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
    }

    highlightSkillBar(skillName) {
        const skillBars = document.querySelectorAll('.skill-bar-container');
        skillBars.forEach(bar => {
            const nameElement = bar.querySelector('.skill-name');
            if (nameElement && nameElement.textContent.includes(skillName)) {
                bar.style.transform = 'scale(1.05)';
                bar.style.transition = 'transform 0.3s ease';
            }
        });
    }

    unhighlightSkillBar(skillName) {
        const skillBars = document.querySelectorAll('.skill-bar-container');
        skillBars.forEach(bar => {
            const nameElement = bar.querySelector('.skill-name');
            if (nameElement && nameElement.textContent.includes(skillName)) {
                bar.style.transform = 'scale(1)';
            }
        });
    }

    showSkillDetails(skill) {
        // Create or update skill details modal
        let modal = document.getElementById('skill-details-modal');
        
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'skill-details-modal';
            modal.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--glass-bg);
                backdrop-filter: blur(20px);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-lg);
                padding: var(--space-lg);
                z-index: var(--z-modal);
                max-width: 400px;
                width: 90%;
                box-shadow: var(--glass-shadow);
                display: none;
            `;
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
                <h3 style="color: ${skill.color}; margin: 0;">${skill.name}</h3>
                <button class="close-modal" style="background: none; border: none; color: var(--color-text); cursor: pointer; font-size: 1.5rem;">
                    &times;
                </button>
            </div>
            <div class="modal-body">
                <div class="skill-detail-icon" style="text-align: center; margin-bottom: var(--space-md);">
                    <i class="${skill.icon}" style="font-size: 3rem; color: ${skill.color};"></i>
                </div>
                <div class="skill-level-display" style="margin-bottom: var(--space-md);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-xs);">
                        <span>Proficiency Level</span>
                        <span style="color: ${skill.color}; font-weight: 600;">${skill.level}%</span>
                    </div>
                    <div class="level-bar" style="height: 8px; background: var(--color-secondary); border-radius: var(--radius-full); overflow: hidden;">
                        <div class="level-fill" style="height: 100%; width: ${skill.level}%; background: ${skill.color}; border-radius: var(--radius-full);"></div>
                    </div>
                </div>
                <div class="skill-description" style="opacity: 0.8;">
                    <p>Expertise in ${skill.name.toLowerCase()} development with ${skill.level}% proficiency. Specialized in creating scalable and efficient solutions.</p>
                </div>
            </div>
        `;

        // Show modal with animation
        modal.style.display = 'block';
        modal.style.animation = 'zoomIn 0.3s ease forwards';

        // Close button event
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            modal.style.animation = 'zoomOut 0.3s ease forwards';
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        });

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.animation = 'zoomOut 0.3s ease forwards';
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 300);
            }
        });
    }

    attachEventListeners() {
        // Pause wheel on hover
        this.container.addEventListener('mouseenter', () => {
            const wheel = this.container.querySelector('.skill-wheel');
            if (wheel) {
                wheel.style.animationPlayState = 'paused';
            }
        });

        // Resume wheel on leave
        this.container.addEventListener('mouseleave', () => {
            const wheel = this.container.querySelector('.skill-wheel');
            if (wheel && !this.isAnimating) {
                wheel.style.animationPlayState = 'running';
            }
        });
    }

    startAutoRotation() {
        // Wheel already has CSS animation
    }
}

// Initialize skill wheel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SkillWheel('skill-wheel-container');
});