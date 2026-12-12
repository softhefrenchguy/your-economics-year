// The questions on the home page, from our own reels, with the reels' drawings (src/assets/quiz,
// transparent, exported from the reels' scenes) on a pale tint. To add one: two drawings and an entry here.
import cookieQuestion from "../assets/quiz/cookie-question.webp";
import cookieAnswer from "../assets/quiz/cookie-answer.webp";
import pizzaQuestion from "../assets/quiz/pizza-question.webp";
import pizzaAnswer from "../assets/quiz/pizza-answer.webp";
import chippyQuestion from "../assets/quiz/chippy-question.webp";
import chippyAnswer from "../assets/quiz/chippy-answer.webp";

export interface QuizQuestion {
  id: string;
  tint: string;
  picture: string;
  pictureAlt: string;
  ask: string;
  options: [string, string];
  right: 0 | 1;
  answerPicture: string;
  answerAlt: string;
  answer: string;
  why: string;
  term: string;
  meaning: string;
}

export const quiz: QuizQuestion[] = [
  {
    id: "cookies",
    tint: "#fde9cd",
    picture: cookieQuestion,
    pictureAlt: "A cookie with a 50p price tag",
    ask: "Canteen cookies go from 50p to 60p. Does the canteen make more money, or less?",
    options: ["More", "Less"],
    right: 0,
    answerPicture: cookieAnswer,
    answerAlt: "A till showing £114",
    answer: "More.",
    why: "You're stuck in school and you still want a cookie, so sales only drop from 200 a day to 190. £100 turns into £114.",
    term: "Price elasticity of demand",
    meaning: "how much sales change when the price changes.",
  },
  {
    id: "pizza",
    tint: "#dfe9fa",
    picture: pizzaQuestion,
    pictureAlt: "A slice of pizza with a £2 price tag",
    ask: "Pizza was £3. The school caps it at £2. Do more of you get a slice, or fewer?",
    options: ["More of us", "Fewer"],
    right: 1,
    answerPicture: pizzaAnswer,
    answerAlt: "Two bars: 150 want a slice, only 60 exist, so 90 go without",
    answer: "Fewer.",
    why: "At £2, 150 of you want one. But it's barely worth making, so there are only 60. Ninety of you get nothing.",
    term: "Maximum price",
    meaning: "a cap on the price. Set it too low and you get a shortage.",
  },
  {
    id: "chippy",
    tint: "#dcf1ec",
    picture: chippyQuestion,
    pictureAlt: "Four workers behind a chippy counter, two of them new",
    ask: "The chippy has one fryer. A third worker added 10 portions an hour. What does a fourth add?",
    options: ["10 more", "2 more"],
    right: 1,
    answerPicture: chippyAnswer,
    answerAlt: "Four fed-up workers crowded round one fryer, and plus two",
    answer: "Just 2.",
    why: "The new guy's as good as the rest. There's still only one fryer, so mostly he's in the way.",
    term: "Diminishing returns",
    meaning: "more workers, same kit, less extra from each one.",
  },
];
