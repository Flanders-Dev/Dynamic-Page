document.addEventListener('DOMContentLoaded', () => {
    var styleDayBtn = document.getElementById('styleDay-btn');
    var styleNightBtn = document.getElementById('styleNight-btn');
    var currentStyleSpan = document.getElementById('current-style');

    var stylesheet1 = document.getElementById('stylesheet1');
    var stylesheet2 = document.getElementById('stylesheet2');

    var updateStyleIndicator = () => {
        if (!stylesheet1.disabled) {
            currentStyleSpan.textContent = 'Light';
        } else {
            currentStyleSpan.textContent = 'Night';
        }
    };

    styleDayBtn.addEventListener('click', () => {
        stylesheet1.disabled = false;
        stylesheet2.disabled = true;
        updateStyleIndicator();
    });

    styleNightBtn.addEventListener('click', () => {
        stylesheet1.disabled = true;
        stylesheet2.disabled = false;
        updateStyleIndicator();
    });

    updateStyleIndicator();
});
