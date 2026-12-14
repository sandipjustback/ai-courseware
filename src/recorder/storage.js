// Recordings live only in this browser, in IndexedDB (video blobs are too big
// for localStorage). Nothing here leaves the device.

const DB_NAME = 'ai-courseware-recordings';
const STORE = 'recordings';

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' }).createIndex('createdAt', 'createdAt');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function withStore(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const result = fn(tx.objectStore(STORE));
    tx.oncomplete = () => { db.close(); resolve(result?.result ?? result); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

export const recordings = {
  save: (rec) => withStore('readwrite', (s) => s.put(rec)),
  get: (id) => withStore('readonly', (s) => s.get(id)),
  remove: (id) => withStore('readwrite', (s) => s.delete(id)),
  // Newest first.
  list: async () => {
    const all = await withStore('readonly', (s) => s.getAll());
    return (all || []).sort((a, b) => b.createdAt - a.createdAt);
  },
};

export const newId = () =>
  (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export function downloadRecording(rec) {
  const ext = rec.mimeType?.includes('mp4') ? 'mp4' : 'webm';
  const date = new Date(rec.createdAt).toISOString().slice(0, 16).replace(/[:T]/g, '-');
  const name = `${(rec.question || 'recording').slice(0, 40).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-${date}.${ext}`;
  const url = URL.createObjectURL(rec.blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
