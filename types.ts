
export interface Sentence {
  id: string;
  text: string;
  category: Category;
  description: string;
  focus: string;
}

export enum Category {
  PHONETIC = 'Phonetic Balance',
  EMOTIONAL = 'Emotional Expression',
  CONVERSATIONAL = 'Conversational',
  TECHNICAL = 'Technical & Complex',
  NARRATIVE = 'Storytelling',
  CUSTOM = 'AI Generated'
}

export interface CategoryData {
  type: Category;
  icon: string;
  description: string;
  sentences: Sentence[];
}
