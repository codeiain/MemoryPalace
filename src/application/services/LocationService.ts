import { Location } from '../../domain/models/Location';
import { PalaceService } from './PalaceService';

export class LocationService {
  constructor(private palaceService: PalaceService) {}

  addLocation(palaceId: string, name: string): void {
    const palace = this.palaceService.getPalaceById(palaceId);
    if (!palace) return;

    const newLocation: Location = {
      id: Date.now().toString(),
      name,
      order: palace.locations.length,
      items: []
    };

    palace.locations.push(newLocation);

    this.palaceService.updatePalace(palace);
  }

  getLocations(palaceId: string): Location[] {
    const palace = this.palaceService.getPalaceById(palaceId);
  
    if (!palace || !palace.locations) {
      return [];
    }
  
    return palace.locations
      .map(l => ({
        ...l,
        items: l.items || []
      }))
      .sort((a, b) => a.order - b.order);
  }
}
