/**
 * DEEB SUN Survey Solutions Website Script
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quoteForm');
    const submitBtn = document.getElementById('submitBtn');

    // Placeholder URL - User needs to replace this with their actual Google Apps Script Web App URL
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwE9TNUNTEAB0Msk4zMZ9O7k2GPgheHbxxNFug2pDWSVEIAbnLg0jSrlZV4PGqHtSii/exec';

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Loading State
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <i class="fa-solid fa-circle-notch fa-spin"></i>
            <span>Submitting...</span>
        `;
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

        // 2. Collect Data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => data[key] = value);

        // 3. Send Data
        fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Requested by user
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
            .then(() => {
                // 4. Success Handling
                // Note: with no-cors, we can't actually read the response status, 
                // so we assume success if the fetch promise resolves.
                alert('Thank you! Your survey request has been submitted successfully. We will contact you soon.');
                form.reset();
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert('There was an error submitting your form. Please try again or call us directly.');
            })
            .finally(() => {
                // 5. Reset Button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            });
    });

    // Optional: Smooth scroll for anchor links (if not supported natively by scroll-behavior: smooth)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
// script.js kadaisi vari
document.getElementById('quoteForm').addEventListener('submit', submitForm);