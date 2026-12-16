// The chat history lives only in the visitor's own browser (IndexedDB); nothing
// is sent to a server. If the browser blocks storage, the chat still works and
// simply forgets on refresh.
const DB_NAME = "nr-chat";
const STORE = "chat";
const KEY = "history";
const STRIKES = "strikes"; // rude messages so far; reset when the chat is cleared
const LIMIT = 60; // newest messages kept

function run(mode, action) {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open(DB_NAME, 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE);
    opening.onerror = () => reject(opening.error);
    opening.onsuccess = () => {
      const db = opening.result;
      const tx = db.transaction(STORE, mode);
      const request = action(tx.objectStore(STORE));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onabort = tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}

export async function loadChat() {
  try {
    return (await run("readonly", (store) => store.get(KEY))) ?? [];
  } catch {
    return [];
  }
}

export async function saveChat(messages) {
  try {
    await run("readwrite", (store) => store.put(messages.slice(-LIMIT), KEY));
  } catch {
    // Storage is full or blocked: keep chatting without history
  }
}

export async function loadStrikes() {
  try {
    return Number(await run("readonly", (store) => store.get(STRIKES))) || 0;
  } catch {
    return 0;
  }
}

export async function saveStrikes(count) {
  try {
    await run("readwrite", (store) => store.put(count, STRIKES));
  } catch {
    // Storage is blocked: the count lasts until the page is reloaded
  }
}
