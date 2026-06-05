export interface Occurrence {
  id: number;
  titulo: string;
  bairro: string;
  descricao: string;
  status: string;
  data: string;
}

export const occurrences: Occurrence[] = [];