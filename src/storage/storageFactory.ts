import { StorageProvider, SyncProvider } from './interfaces';
import { LocalStorageProvider } from './localStorage';

let storageInstance: StorageProvider | SyncProvider;

export const getStorageProvider = (): StorageProvider => {
  if (!storageInstance) {
    // For now, use local storage only
    // Later we can add Supabase sync provider
    storageInstance = new LocalStorageProvider();
  }
  return storageInstance;
};

export const setStorageProvider = (provider: StorageProvider | SyncProvider) => {
  storageInstance = provider;
};