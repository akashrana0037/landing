document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('leadForm');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic form validation
            const inputs = leadForm.querySelectorAll('input[required]');
            let isValid = true;
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '#ddd';
                }
            });

            if (isValid) {
                // Show visual confirmation
                const originalContent = leadForm.innerHTML;
                leadForm.innerHTML = `
                    <div style="text-align: center; padding: 40px 0;">
                        <i class="fas fa-check-circle" style="font-size: 3rem; color: #006D77; margin-bottom: 20px;"></i>
                        <h3 style="color: #006D77;">Request Received!</h3>
                        <p style="color: #666; margin-top: 10px;">Our medical representative will call you back within 15 minutes.</p>
                        <button onclick="location.reload()" style="margin-top: 20px; background: transparent; border: 1px solid #006D77; color: #006D77; padding: 10px 20px; border-radius: 8px; cursor: pointer;">Done</button>
                    </div>
                `;
            }
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // KPI Counter Animation (Basic)
    const stats = document.querySelectorAll('.kpi-item h4');
    stats.forEach(stat => {
        const value = stat.innerText;
        if (value.includes('+') || value.includes('M')) {
            // Static animation or just keep as is for this simple clone
            stat.style.opacity = '1';
        }
    });

    console.log('Aster Labs Elite Landing Page Initialized.');
});
