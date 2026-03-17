import { Document } from 'mongoose';

export interface ICar extends Omit<Document, 'model'> {
  id: number;
  brand: string;
  color: string;
  model: string;
}
