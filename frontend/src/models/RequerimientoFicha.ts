export interface RequerimientoFicha {
  id: string;
  pacFichaId: string;
  description: string;
  itemId: string;
  quantity: number;
  estimatedCost: number;
}

export interface RequerimientoFichaCreate {
  description: string;
  itemId: string;
  quantity: number;
  estimatedCost: number;
}