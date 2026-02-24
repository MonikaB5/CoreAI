function generateContent() {
    const topic = document.getElementById('topic').value;
    const level = document.getElementById('level').value;
    const mode = document.getElementById('mode').value;
    const outputDiv = document.getElementById('output');
    const loadingDiv = document.getElementById('loading');

    if (!topic) {
        alert("Please enter a topic!");
        return;
    }

    outputDiv.innerHTML = '';
    loadingDiv.style.display = 'block';

    fetch('/generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ topic, level, mode })
    })
    .then(res => res.json())
    .then(data => {
        loadingDiv.style.display = 'none';

        if (mode === 'audio') {
            // Play audio lesson
            const audio = new Audio(data.audio_url);
            audio.play();
            outputDiv.innerHTML = '🎧 Playing audio lesson...';
        } else {
            outputDiv.innerHTML = data.output + 
                `<br><button onclick="copyOutput()">📋 Copy</button>
                 <button onclick="downloadOutput()">💾 Download</button>`;
        }
    })
    .catch(err => {
        loadingDiv.style.display = 'none';
        outputDiv.innerHTML = '❌ Error generating content. Please try again.';
        console.error(err);
    });
}

// Copy to clipboard
function copyOutput() {
    const output = document.getElementById('output').innerText;
    navigator.clipboard.writeText(output);
    alert("Copied to clipboard!");
}

// Download as text file
function downloadOutput() {
    const output = document.getElementById('output').innerText;
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "AI_Lesson.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}