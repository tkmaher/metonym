const API_URL = new URL(`https://metonym-worker.tomaszkkmaher.workers.dev/api/`);

export async function fetchToday() {
    'use cache'
    try {
        const res = await fetch(`${API_URL}today`);
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        console.log('Response from fetchToday:', data);
        return data;
    } catch (e: any) {
        return { error: e.message };
    }
}

export async function fetchArchive() {
    'use cache'
    try {
        const res = await fetch(`${API_URL}archive`);
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        console.log('Response from fetchArchive:', data);
        return data;
    } catch (e: any) {
        return { error: e.message };
    }
}