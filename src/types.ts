export type Category = 'konsep' | 'keyword' | 'onpage' | 'technical' | 'offpage' | 'metrik';

export interface GlossaryTerm {
  term: string;
  cat: Category;
  catLabel: string;
  def: string;
  analogy: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
