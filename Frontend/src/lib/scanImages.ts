import type { AnalysisResult } from "../types";

type Images = Pick<AnalysisResult, "imageDataUrl" | "gradcam">;

// Keep full-size uploads out of localStorage and load only the selected scan.
let connection: Promise<IDBDatabase> | undefined;

async function access<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("foodguard-images", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("scans");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const db = await connection;
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction("scans", mode);
    const request = action(tx.objectStore("scans"));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error);
  });
}

export const saveImages = (id: string, images: Images) =>
  access("readwrite", store => store.put(images, id));

export const loadImages = (id: string): Promise<Images | undefined> =>
  access("readonly", store => store.get(id));

export const clearImages = () => access("readwrite", store => store.clear());
