import { MemoryItem } from "../../domain/models/MemoryItem";
import { PalaceService } from "./PalaceService";

export class MemoryItemService {
  constructor(private palaceService: PalaceService) {}

  addItem(palaceId: string, locationId: string, title: string) {
    const palace = this.palaceService.getPalaceById(palaceId);
    if (!palace) return;

    const location = palace.locations.find(l => l.id === locationId);
    if (!location) return;

    const newItem: MemoryItem = {
      id: Date.now().toString(),
      title
    };

    location.items = location.items || [];
    location.items.push(newItem);

    this.palaceService.updatePalace(palace);
  }

  getItems(palaceId: string, locationId: string): MemoryItem[] {
    const palace = this.palaceService.getPalaceById(palaceId);
    if (!palace) return [];

    const location = palace.locations.find(l => l.id === locationId);
    if (!location) return [];

    return location.items || [];
  }
}