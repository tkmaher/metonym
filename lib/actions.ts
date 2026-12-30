import { cacheLife } from 'next/cache';
import { connection } from 'next/server';

const API_URL = 'https://metonym-worker.tomaszkkmaher.workers.dev/api/';

// YYYY-MM-DD in Central time
function centralDate() {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Etc/GMT+6',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(new Date());
}

// `day` isn't used in the body, but it is part of the cache key
async function getCached(endpoint: 'today' | 'archive', day: string) {
    'use cache'
    // Short revalidate in case the worker updates a bit after midnight
    cacheLife({ stale: 60, revalidate: 300, expire: 86400 });

    const res = await fetch(`${API_URL}${endpoint}`);
    if (!res.ok) {
        // Throw so that failures don't get cached
        throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
}

async function fetchResults(endpoint: 'today' | 'archive') {
    // Read the clock at request time, not at build/prerender time
    await connection();
    try {
        return await getCached(endpoint, centralDate());
    } catch (e: any) {
        return { error: e.message };
    }
}

export async function fetchToday() {
    return fetchResults('today');
}

export async function fetchArchive() {
    return fetchResults('archive');
}