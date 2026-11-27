// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Target all exercise toggle buttons across all workout pages
    const toggleButtons = document.querySelectorAll('.toggle-btn');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Find the exercise card container and its hidden info box
            const card = button.closest('.exercise-card');
            const infoBox = card.querySelector('.exercise-info');

            // Toggle visibility of the GIF and step-by-step instructions
            if (infoBox.style.display === 'none' || !infoBox.style.display) {
                infoBox.style.display = 'block';
                button.textContent = 'Hide Details';
                button.classList.add('active');
            } else {
                infoBox.style.display = 'none';
                button.textContent = 'Show Exercise';
                button.classList.remove('active');
            }
        });
    });

});