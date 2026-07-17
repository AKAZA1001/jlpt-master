import type { VocabularyItem } from '../data/jlptData';

export function getWordCategory(item: VocabularyItem): string {
  const hiragana = item.hiragana.toLowerCase();
  const english = item.english.toLowerCase();
  const japanese = item.japanese;

  // Greetings
  const greetings = [
    'おはようございます', 'こんにちは', 'こんばんは', 'さようなら', 'さよなら', 
    'ありがとうございます', 'すみません', 'はい', 'いいえ', 'もしもし', 'はじめまして'
  ];
  if (greetings.includes(hiragana) || greetings.includes(japanese)) {
    return 'Greetings';
  }

  // Numbers
  const numbers = [
    'いち', 'に', 'さん', 'よん', 'し', 'ご', 'ろく', 'なな', 'しち', 'はち', 
    'きゅう', 'く', 'じゅう', 'ひゃく', 'せん', 'まん', 'ゼロ', 'れい'
  ];
  if (
    numbers.includes(hiragana) || 
    /^[0-9]/.test(english) || 
    (english.includes('one') && (english.includes('1') || english === 'one')) || 
    english === 'two' || 
    english === 'three' || 
    english === 'four' || 
    english === 'five' || 
    english === 'six' || 
    english === 'seven' || 
    english === 'eight' || 
    english === 'nine' || 
    english === 'ten'
  ) {
    return 'Numbers';
  }

  // Family
  if (
    english.includes('father') || 
    english.includes('mother') || 
    english.includes('brother') || 
    english.includes('sister') || 
    english.includes('parents') || 
    english.includes('family') || 
    english.includes('child') || 
    english.includes('son') || 
    english.includes('daughter') || 
    hiragana.includes('かぞく') || 
    hiragana.includes('こども') || 
    hiragana.includes('おや')
  ) {
    return 'Family';
  }

  // Time
  if (
    english.includes('time') || 
    english.includes('hour') || 
    english.includes('minute') || 
    english.includes('year') || 
    english.includes('month') || 
    english.includes('week') || 
    english.includes('day') || 
    english.includes('today') || 
    english.includes('tomorrow') || 
    english.includes('yesterday') || 
    english.includes('morning') || 
    english.includes('evening') || 
    english.includes('night') || 
    hiragana.includes('ようび')
  ) {
    return 'Time';
  }

  // Food
  if (
    english.includes('food') || 
    english.includes('meal') || 
    english.includes('breakfast') || 
    english.includes('lunch') || 
    english.includes('dinner') || 
    english.includes('rice') || 
    english.includes('bread') || 
    english.includes('water') || 
    english.includes('tea') || 
    english.includes('meat') || 
    english.includes('fish') || 
    english.includes('vegetable') || 
    english.includes('apple') || 
    english.includes('fruit') || 
    hiragana.includes('たべもの') || 
    hiragana.includes('のみもの')
  ) {
    return 'Food';
  }

  // Emotions
  if (
    english.includes('happy') || 
    english.includes('sad') || 
    english.includes('angry') || 
    english.includes('scared') || 
    english.includes('love') || 
    english.includes('like') || 
    english.includes('hate') || 
    english.includes('feeling')
  ) {
    return 'Emotions';
  }

  // Verbs (heuristic: starts with "to ")
  if (
    english.startsWith('to ') || 
    english.includes('to meet') || 
    english.includes('to go') || 
    english.includes('to do') || 
    english.includes('to write')
  ) {
    return 'Verbs';
  }

  // Adjectives
  if (
    english.includes('big') || 
    english.includes('small') || 
    english.includes('new') || 
    english.includes('old') || 
    english.includes('expensive') || 
    english.includes('cheap') || 
    english.includes('near') || 
    english.includes('far') ||
    english.includes('adjective')
  ) {
    return 'Adjectives';
  }

  return 'Nouns';
}
