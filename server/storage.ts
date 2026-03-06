export interface IStorage {
  // Frontend only, no backend storage needed
}

export class MemStorage implements IStorage {
  // Empty implementation
}

export const storage = new MemStorage();
