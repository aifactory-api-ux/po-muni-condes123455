export interface Documento {
  id: string;
  fichaId: string;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface DocumentoCreate {
  fichaId: string;
  type: string;
  url: string;
}