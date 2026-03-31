import { MemoryItem } from "./MemoryItem";

export type Location = {
  id: string;
  name: string;
  order: number;
  items: MemoryItem[];
};