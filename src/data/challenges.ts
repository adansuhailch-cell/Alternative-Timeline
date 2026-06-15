export const CHALLENGES = [
  "What if dinosaurs survived the asteroid?",
  "What if humans lived 300 years?",
  "What if AI governed society?",
  "What if the internet was invented in 1850?",
  "What if money was abolished tomorrow?",
  "What if everyone could read minds for one day?",
  "What if gravity was 50% weaker?",
  "What if sleep was optional?",
  "What if cities were built underwater?",
  "What if cars never existed?",
  "What if humanity colonized Mars at 25?",
  "What if music was banned for a decade?",
  "What if dreams could be recorded and shared?",
  "What if you could pause time for 1 hour a day?",
  "What if humans had wings?",
  "What if every job paid the same?",
  "What if the Roman Empire never fell?",
  "What if you woke up fluent in every language?",
  "What if photography was never invented?",
  "What if cats ruled the world?",
  "What if you could rewind 1 minute of your life daily?",
  "What if every house had a working portal?",
  "What if school lasted only 4 years total?",
  "What if oceans glowed at night?",
  "What if humans hibernated in winter?",
  "What if emotions had visible colors?",
  "What if the moon disappeared overnight?",
  "What if memories could be sold?",
  "What if everyone had a personal AI from birth?",
  "What if the world had only one timezone?",
];

export function getTodaysChallenge() {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return CHALLENGES[day % CHALLENGES.length];
}
