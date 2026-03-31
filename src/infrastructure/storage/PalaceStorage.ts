import { Palace } from "../../domain/models/Palace";

export class PalaceStorage {
  private key = "palaces";

  getAll(): Palace[] {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : [];
  }

  saveAll(palaces: Palace[]): void {
    localStorage.setItem(this.key, JSON.stringify(palaces));
  }
}