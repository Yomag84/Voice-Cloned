
import { Category, Sentence } from './types';

export const STATIC_SENTENCES: Sentence[] = [
  // Phonetic Balance (Harvard Sentences etc.)
  {
    id: 'p1',
    text: "The birch canoe slid on the smooth planks.",
    category: Category.PHONETIC,
    description: "Contains diverse vowel sounds and soft consonants.",
    focus: "Vowel clarity"
  },
  {
    id: 'p2',
    text: "Glue the sheet to the dark blue background.",
    category: Category.PHONETIC,
    description: "Good for testing 'u' and 'oo' sounds.",
    focus: "Articulation"
  },
  {
    id: 'p3',
    text: "The box was thrown beside the parked truck.",
    category: Category.PHONETIC,
    description: "Staccato consonants and plosives.",
    focus: "Plosive power"
  },
  // Emotional
  {
    id: 'e1',
    text: "I can't believe you actually remembered my birthday after all these years!",
    category: Category.EMOTIONAL,
    description: "High energy, pleasant surprise.",
    focus: "Excitement"
  },
  {
    id: 'e2',
    text: "Whatever you decide to do, it really doesn't matter to me anymore.",
    category: Category.EMOTIONAL,
    description: "Flat, cold, or dismissive tone.",
    focus: "Apathy/Coldness"
  },
  {
    id: 'e3',
    text: "Stay back! You have no idea what you're dealing with right now.",
    category: Category.EMOTIONAL,
    description: "Urgency, intensity, and potential aggression.",
    focus: "High Tension"
  },
  // Conversational
  {
    id: 'c1',
    text: "So, I was thinking we could grab coffee tomorrow? If you're free, that is.",
    category: Category.CONVERSATIONAL,
    description: "Natural pauses, filler-like phrasing, and rising intonation.",
    focus: "Natural Flow"
  },
  {
    id: 'c2',
    text: "Yeah, totally. I mean, it's not like we haven't tried that before, right?",
    category: Category.CONVERSATIONAL,
    description: "Colloquialisms and informal rhythm.",
    focus: "Informality"
  },
  // Technical
  {
    id: 't1',
    text: "The synchronous microprocessor utilized an advanced lithography process for its transistors.",
    category: Category.TECHNICAL,
    description: "Multi-syllabic words and precise articulation requirements.",
    focus: "Diction"
  },
  {
    id: 't2',
    text: "Atmospheric pressure gradients frequently result in significant meteorological shifts.",
    category: Category.TECHNICAL,
    description: "Complex scientific terminology.",
    focus: "Precision"
  }
];
