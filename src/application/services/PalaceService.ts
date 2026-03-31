import { Palace } from "../../domain/models/Palace";
import { PalaceStorage } from "../../infrastructure/storage/PalaceStorage";

export class PalaceService {
  constructor(private storage: PalaceStorage) {}

  getPalaces(): Palace[] {
    const palaces = this.storage.getAll();
  
    // Ensure all palaces have locations
    return palaces.map(p => ({
      ...p,
      locations: p.locations || []
    }));
  }

  getPalaceById(id: string): Palace | undefined {
    const palace = this.storage.getAll().find(p => p.id === id);
  
    if (!palace) return undefined;
  
    return {
      ...palace,
      locations: palace.locations || []
    };
  }

  createPalace(name: string): Palace {
    const palaces = this.storage.getAll();

    const newPalace: Palace = {
      id: Date.now().toString(),
      name,
      locations: []
    };

    const updated = [...palaces, newPalace];
    this.storage.saveAll(updated);

    return newPalace;
  }

  updatePalace(updatedPalace: Palace): void {
    const palaces = this.storage.getAll().map(p =>
      p.id === updatedPalace.id ? updatedPalace : p
    );

    this.storage.saveAll(palaces);
  }
}