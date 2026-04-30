document.getElementById('bakeryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const flavor = document.getElementById('flavorChoice').options[document.getElementById('flavorChoice').selectedIndex].text;
    const status = document.getElementById('formStatus');
    
    // Aesthetic loading state
    status.style.color = "#333";
    status.innerText = "Processing your order... hang tight! 🎂";
    
    setTimeout(() => {
        status.style.color = "#ff6b6b";
        status.innerText = `Bet! Your ${flavor} order is locked in. We'll hit you up soon!`;
        this.reset();
    }, 2000);
});

// Simple scroll reveal effect
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < window.innerHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});