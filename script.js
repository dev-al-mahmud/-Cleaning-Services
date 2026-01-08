document.addEventListener('DOMContentLoaded', () => {
    const speech = window.speechSynthesis;
    let currentlySpeaking = null;

    document.querySelectorAll('.speaker-btn').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-text-target');
            const textToSpeak = document.getElementById(targetId).textContent;

            if (speech.speaking && currentlySpeaking === textToSpeak) {
                speech.cancel();
                currentlySpeaking = null;
            } else {
                if (speech.speaking) {
                    speech.cancel();
                }
                const utterance = new SpeechSynthesisUtterance(textToSpeak);
                speech.speak(utterance);
                currentlySpeaking = textToSpeak;
            }
        });
    });
});
