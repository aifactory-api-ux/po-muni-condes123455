export interface PacFicha {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  status: string;
}

export interface PacFichaCreate {
  userId: string;
  title: string;
  status: string;
}