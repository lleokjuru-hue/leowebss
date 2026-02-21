
export interface Product {
  id: string;
  nome: string;
  slug: string;
  descricao_curta: string;
  descricao_longa: string;
  preco: number;
  categoria: string;
  colecao: string;
  tecidos: string[];
  tamanhos: string[];
  imagens: string[];
  video?: string;
  destaque: boolean;
  estoque: number;
  ocasiao: string[];
  materiais_detalhe?: string;
  exclusivo: boolean;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
