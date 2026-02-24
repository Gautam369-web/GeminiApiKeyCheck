document.addEventListener('DOMContentLoaded', () => {
    const apiKeyInput = document.getElementById('api-key');
    const checkBtn = document.getElementById('check-btn');
    const statusMessage = document.getElementById('status-message');
    const resultsSection = document.getElementById('results-section');
    const modelList = document.getElementById('model-list');

    checkBtn.addEventListener('click', async () => {
        const apiKey = apiKeyInput.value.trim();

        if (!apiKey) {
            showStatus('Please enter an API key.', 'error');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
            const data = await response.json();

            if (response.ok) {
                showStatus('✅ API Key is valid!', 'success');
                displayModels(data.models);
            } else {
                const errorMsg = data.error ? data.error.message : 'Invalid API Key';
                showStatus(`❌ Error: ${errorMsg}`, 'error');
                hideResults();
            }
        } catch (error) {
            showStatus(`❌ Network error: ${error.message}`, 'error');
            hideResults();
        } finally {
            setLoading(false);
        }
    });

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        statusMessage.style.display = 'block';
    }

    function setLoading(isLoading) {
        if (isLoading) {
            checkBtn.disabled = true;
            checkBtn.textContent = 'Checking...';
        } else {
            checkBtn.disabled = false;
            checkBtn.textContent = 'Check Status';
        }
    }

    function displayModels(models) {
        modelList.innerHTML = '';
        resultsSection.classList.remove('hidden');

        const filteredModels = models.filter(m => m.supportedGenerationMethods.includes('generateContent'));

        if (filteredModels.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No models found for this key.';
            modelList.appendChild(li);
        } else {
            filteredModels.forEach(model => {
                const li = document.createElement('li');
                li.textContent = model.displayName || model.name.replace('models/', '');
                modelList.appendChild(li);
            });
        }
    }

    function hideResults() {
        resultsSection.classList.add('hidden');
    }
});
