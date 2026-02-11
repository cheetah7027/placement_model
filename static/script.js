document.getElementById('predict-form').addEventListener('submit', async function (e) {
    e.preventDefault();

    const cgpa = document.getElementById('cgpa').value;
    const iq = document.getElementById('iq').value;
    const resultBox = document.getElementById('result');
    const resultContent = document.getElementById('result-content');
    const loader = document.querySelector('.loader');
    const statusText = document.getElementById('status-text');
    const probText = document.getElementById('probability-text');
    const btn = document.getElementById('predict-btn');
    const sadEmoji = document.getElementById('sad-emoji');
    const card = document.querySelector('.card');
    const muteBtn = document.getElementById('mute-btn');
    const audioSuccess = document.getElementById('audio-success');
    const audioFailure = document.getElementById('audio-failure');
    const body = document.body;

    let isMuted = false;

    // Mute Toggle Logic
    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.innerText = isMuted ? '🔇' : '🔊';
        if (isMuted) {
            audioSuccess.pause();
            audioFailure.pause();
        }
    });

    const stopAudio = () => {
        audioSuccess.pause();
        audioSuccess.currentTime = 0;
        audioFailure.pause();
        audioFailure.currentTime = 0;
    };

    const playAudio = (audio) => {
        if (!isMuted) {
            stopAudio();
            audio.play().catch(e => console.log("Audio play failed:", e));
        }
    };

    // Reset Animations & Audio
    stopAudio();
    card.classList.remove('sad-glow', 'shake');
    body.classList.remove('grayscale');
    sadEmoji.classList.add('hidden');
    const oldViolinText = document.querySelector('.sad-violin-text');
    if (oldViolinText) oldViolinText.remove();

    // Basic Validation
    if (cgpa < 0 || cgpa > 10) {
        alert("CGPA must be between 0 and 10");
        return;
    }
    if (iq < 70 || iq > 200) {
        alert("IQ must be between 70 and 200");
        return;
    }

    // Show Loader
    resultBox.classList.remove('hidden', 'visible');
    void resultBox.offsetWidth; // Trigger reflow
    resultBox.classList.add('visible');
    resultContent.classList.add('hidden');
    loader.classList.remove('hidden');
    btn.disabled = true;
    btn.innerText = "Predicting...";

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ cgpa: cgpa, iq: iq }),
        });

        const data = await response.json();

        loader.classList.add('hidden');
        resultContent.classList.remove('hidden');
        resultBox.classList.remove('success', 'failure');

        if (response.ok) {
            if (data.placement === 1) {
                statusText.innerText = "Placement Hoga! 🎉";
                resultBox.classList.add('success');
                // Confetti Animation
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 }
                });
                // Play Success Audio
                playAudio(audioSuccess);
            } else {
                statusText.innerText = "Placement Nahi Hoga 😔";
                resultBox.classList.add('failure');

                // Sad Animation
                card.classList.add('sad-glow', 'shake');
                body.classList.add('grayscale');
                sadEmoji.classList.remove('hidden');

                // Motivational Text
                const violinText = document.createElement('div');
                violinText.innerText = "Keep improving. Your comeback will be stronger 💪";
                violinText.className = "sad-violin-text";
                resultContent.appendChild(violinText);

                // Play Failure Audio
                audioFailure.volume = 0.5;
                playAudio(audioFailure);
            }
            probText.innerText = `Probability: ${(data.probability * 100).toFixed(2)}%`;
        } else {
            statusText.innerText = "Error";
            probText.innerText = data.error || "Something went wrong";
            resultBox.classList.add('failure');
        }

    } catch (error) {
        loader.classList.add('hidden');
        resultContent.classList.remove('hidden');
        statusText.innerText = "Network Error";
        probText.innerText = "Could not connect to server";
        resultBox.classList.add('failure');
        console.error('Error:', error);
    } finally {
        btn.disabled = false;
        btn.innerText = "Predict Future";
    }
});
