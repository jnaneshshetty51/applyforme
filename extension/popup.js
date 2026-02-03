let currentJob = null;

// Initialize Popup
document.addEventListener('DOMContentLoaded', async () => {
    // Load Token
    const data = await chrome.storage.local.get(['apiToken']);
    if (data.apiToken) {
        document.getElementById('token').value = data.apiToken;
    }

    // Extract Job Info from current tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    try {
        const response = await chrome.tabs.sendMessage(tab.id, { action: "extractJob" });
        if (response) {
            currentJob = response;
            document.getElementById('title').innerText = response.title || 'Unknown Title';
            document.getElementById('company').innerText = response.company || 'Unknown Company';
        } else {
            document.getElementById('job-info').innerHTML = '<p style="text-align:center; color:#6b7280; font-style:italic;">Navigate to a job post on LinkedIn or Indeed to import.</p>';
        }
    } catch (e) {
        document.getElementById('job-info').innerHTML = '<p style="text-align:center; color:#6b7280; font-style:italic;">Navigate to a job post on LinkedIn or Indeed to import.</p>';
    }

    // Handle Save Token
    document.getElementById('token').addEventListener('change', (e) => {
        chrome.storage.local.set({ apiToken: e.target.value });
    });

    // Handle Import
    document.getElementById('import-btn').addEventListener('click', async () => {
        const token = document.getElementById('token').value;
        const statusEl = document.getElementById('status');
        const btn = document.getElementById('import-btn');

        if (!token) {
            statusEl.innerText = "Please enter your API Token first.";
            statusEl.className = "error";
            return;
        }

        if (!currentJob) return;

        btn.disabled = true;
        btn.innerText = "Importing...";
        statusEl.innerText = "";

        try {
            const response = await fetch('http://localhost:3000/api/jobs/import', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(currentJob)
            });

            const result = await response.json();

            if (result.success) {
                statusEl.innerText = "✅ Job imported successfully!";
                statusEl.className = "success";
                btn.innerText = "Imported!";
            } else {
                statusEl.innerText = `❌ Error: ${result.error}`;
                statusEl.className = "error";
                btn.disabled = false;
                btn.innerText = "🚀 Import Job";
            }
        } catch (error) {
            statusEl.innerText = "❌ Connection failed. Is the server running?";
            statusEl.className = "error";
            btn.disabled = false;
            btn.innerText = "🚀 Import Job";
        }
    });
});
