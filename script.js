// PupCradle Email Signup Handler
// This script handles the email signup form and sends data to your email service

document.getElementById('signup-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = this.email.value;
    const messageEl = document.getElementById('form-message');
    const submitBtn = this.querySelector('button[type="submit"]');
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing up...';
    
    try {
        // Option 1: Send to Formspree (works as-is, requires setup at formspree.io)
        const response = await fetch('https://formspree.io/f/xdaqzvdd', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                _subject: 'New PupCradle Signup',
                _wpcf7: 1,
                _wpcf7_nonce: 1,
                _wpcf7_unit_tag: 1
            })
        });

        if (response.ok) {
            messageEl.textContent = '✓ Thanks for signing up! Check your email for updates.';
            messageEl.classList.remove('hidden');
            messageEl.classList.add('text-green-300');
            this.email.value = '';
            submitBtn.textContent = 'Sign Up';
            submitBtn.disabled = false;
        } else {
            throw new Error('Signup failed');
        }
    } catch (error) {
        console.error('Error:', error);
        messageEl.textContent = '✗ Something went wrong. Please try again.';
        messageEl.classList.remove('hidden');
        messageEl.classList.add('text-red-300');
        submitBtn.textContent = 'Sign Up';
        submitBtn.disabled = false;
    }
});

console.log('PupCradle signup form ready');
