// Add a small "clicl" animation and keyboard support for the card links.
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        setTimeout(() =>
            card.classList.remove('clicked'), 250);
    });
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === '') {
            card.click();
        }
    });
    // make cards focusable for keyboard
    card.setAttribute('tabinedex', '0');
})