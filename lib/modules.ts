import type { FunModule } from "@/types/module";
import GuessNumber from "@/modules/GuessNumber";
import RockPaperScissors from "@/modules/RockPaperScissors";
import Magic8Ball from "@/modules/Magic8Ball";
import CoinFlip from "@/modules/CoinFlip";
import RandomJoke from "@/modules/RandomJoke";
import BubbleWrap from "@/modules/BubbleWrap";
import ConfettiButton from "@/modules/ConfettiButton";
import WheelOfFortune from "@/modules/WheelOfFortune";
import MemoryCards from "@/modules/MemoryCards";
import ReactionTest from "@/modules/ReactionTest";
import TypingSpeed from "@/modules/TypingSpeed";
import EmojiPuzzle from "@/modules/EmojiPuzzle";
import WordGuess from "@/modules/WordGuess";
import WouldYouRather from "@/modules/WouldYouRather";
import TruthOrDare from "@/modules/TruthOrDare";
import ColorGenerator from "@/modules/ColorGenerator";
import RandomFact from "@/modules/RandomFact";
import NameGenerator from "@/modules/NameGenerator";
import ParticlePlayground from "@/modules/ParticlePlayground";
import AIJoke from "@/modules/AIJoke";
import AIRoast from "@/modules/AIRoast";
import AIStory from "@/modules/AIStory";
import AICompliment from "@/modules/AICompliment";
import DiceRoller from "@/modules/DiceRoller";
import FortuneCookie from "@/modules/FortuneCookie";
import FakeFortuneTeller from "@/modules/FakeFortuneTeller";
import RandomCompliment from "@/modules/RandomCompliment";
import DailyTrivia from "@/modules/DailyTrivia";
import RandomAvatar from "@/modules/RandomAvatar";
import ASCIIArt from "@/modules/ASCIIArt";
import MemeViewer from "@/modules/MemeViewer";
import GIFExplorer from "@/modules/GIFExplorer";
import KeyboardPiano from "@/modules/KeyboardPiano";
import VirtualDrum from "@/modules/VirtualDrum";
import MiniSynth from "@/modules/MiniSynth";
import { RelaxationSounds, RainSounds } from "@/modules/NoisePlayers";
import VirtualFireplace from "@/modules/VirtualFireplace";
import DigitalAquarium from "@/modules/DigitalAquarium";
import ZenMode from "@/modules/ZenMode";
import Fireworks from "@/modules/Fireworks";
import PixelPainter from "@/modules/PixelPainter";
import DrawingBoard from "@/modules/DrawingBoard";

export const MODULES: FunModule[] = [
  {
    slug: "guess-number",
    title: "Guess the Number",
    description: "1-100 arasında sayıyı bul",
    icon: "🔢",
    category: "games",
    accent: "from-purple-500/30 to-fuchsia-500/10",
    featured: true,
    trending: true,
    Component: GuessNumber,
  },
  {
    slug: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    description: "Bilgisayara karşı oyna",
    icon: "✊",
    category: "games",
    accent: "from-cyan-500/30 to-blue-500/10",
    featured: true,
    Component: RockPaperScissors,
  },
  {
    slug: "magic-8-ball",
    title: "Magic 8 Ball",
    description: "Kaderine sor",
    icon: "🎱",
    category: "games",
    accent: "from-indigo-500/30 to-purple-500/10",
    trending: true,
    Component: Magic8Ball,
  },
  {
    slug: "coin-flip",
    title: "Coin Flip",
    description: "Yazı mı tura mı?",
    icon: "🪙",
    category: "games",
    accent: "from-amber-500/30 to-yellow-500/10",
    Component: CoinFlip,
  },
  {
    slug: "random-joke",
    title: "Random Joke",
    description: "Güne gülümsemeyle başla",
    icon: "😂",
    category: "social",
    accent: "from-pink-500/30 to-rose-500/10",
    featured: true,
    Component: RandomJoke,
  },
  {
    slug: "bubble-wrap",
    title: "Bubble Wrap",
    description: "Stresi patlat",
    icon: "🫧",
    category: "visual",
    accent: "from-teal-500/30 to-cyan-500/10",
    Component: BubbleWrap,
  },
  {
    slug: "confetti-button",
    title: "Confetti Button",
    description: "Anlık kutlama",
    icon: "🎉",
    category: "visual",
    accent: "from-fuchsia-500/30 to-pink-500/10",
    trending: true,
    Component: ConfettiButton,
  },
  {
    slug: "wheel-of-fortune",
    title: "Wheel of Fortune",
    description: "Şansını dene",
    icon: "🎡",
    category: "games",
    accent: "from-violet-500/30 to-purple-500/10",
    featured: true,
    Component: WheelOfFortune,
  },
  {
    slug: "memory-cards",
    title: "Memory Cards",
    description: "Eşleştirme oyunu",
    icon: "🃏",
    category: "games",
    accent: "from-emerald-500/30 to-teal-500/10",
    Component: MemoryCards,
  },
  {
    slug: "reaction-test",
    title: "Reaction Test",
    description: "Tepki hızını ölç",
    icon: "⚡",
    category: "games",
    accent: "from-yellow-500/30 to-amber-500/10",
    trending: true,
    Component: ReactionTest,
  },
  {
    slug: "typing-speed",
    title: "Typing Speed",
    description: "Dakikada kelime",
    icon: "⌨️",
    category: "games",
    accent: "from-sky-500/30 to-blue-500/10",
    Component: TypingSpeed,
  },
  {
    slug: "emoji-puzzle",
    title: "Emoji Puzzle",
    description: "Emojiyi çöz",
    icon: "🧩",
    category: "games",
    accent: "from-purple-500/30 to-fuchsia-500/10",
    Component: EmojiPuzzle,
  },
  {
    slug: "word-guess",
    title: "Word Guess",
    description: "Kelimeyi bul",
    icon: "🔤",
    category: "games",
    accent: "from-indigo-500/30 to-violet-500/10",
    Component: WordGuess,
  },
  {
    slug: "would-you-rather",
    title: "Would You Rather",
    description: "Hangisini seçerdin?",
    icon: "🤔",
    category: "social",
    accent: "from-rose-500/30 to-pink-500/10",
    Component: WouldYouRather,
  },
  {
    slug: "truth-or-dare",
    title: "Truth or Dare",
    description: "İtiraf mı meydan okuma mı?",
    icon: "🔥",
    category: "social",
    accent: "from-red-500/30 to-orange-500/10",
    trending: true,
    Component: TruthOrDare,
  },
  {
    slug: "color-generator",
    title: "Color Generator",
    description: "Rastgele renk",
    icon: "🎨",
    category: "visual",
    accent: "from-pink-500/30 to-purple-500/10",
    Component: ColorGenerator,
  },
  {
    slug: "random-fact",
    title: "Random Fact",
    description: "İlginç bilgi",
    icon: "🧠",
    category: "social",
    accent: "from-cyan-500/30 to-teal-500/10",
    Component: RandomFact,
  },
  {
    slug: "name-generator",
    title: "Name Generator",
    description: "Eğlenceli isim üret",
    icon: "✨",
    category: "social",
    accent: "from-fuchsia-500/30 to-pink-500/10",
    Component: NameGenerator,
  },
  {
    slug: "particle-playground",
    title: "Particle Playground",
    description: "3D parçacık evreni",
    icon: "🌌",
    category: "visual",
    accent: "from-violet-500/30 to-cyan-500/10",
    featured: true,
    trending: true,
    Component: ParticlePlayground,
  },
  {
    slug: "ai-joke",
    title: "AI Joke",
    description: "AI'dan komik şeyler",
    icon: "😂",
    category: "ai",
    accent: "from-purple-500/30 to-pink-500/10",
    Component: AIJoke,
  },
  {
    slug: "ai-roast",
    title: "AI Roast",
    description: "Kendini ateşe at",
    icon: "🔥",
    category: "ai",
    accent: "from-orange-500/30 to-red-500/10",
    Component: AIRoast,
  },
  {
    slug: "ai-story",
    title: "AI Story",
    description: "Kısa hikayeler",
    icon: "📖",
    category: "ai",
    accent: "from-indigo-500/30 to-violet-500/10",
    Component: AIStory,
  },
  {
    slug: "ai-compliment",
    title: "AI Compliment",
    description: "Bir iltifat kap",
    icon: "💖",
    category: "ai",
    accent: "from-pink-500/30 to-rose-500/10",
    Component: AICompliment,
  },
  {
    slug: "dice-roller",
    title: "Dice Roller",
    description: "Çift zar at",
    icon: "🎲",
    category: "games",
    accent: "from-violet-500/30 to-indigo-500/10",
    Component: DiceRoller,
  },
  {
    slug: "fortune-cookie",
    title: "Fortune Cookie",
    description: "Falını gör",
    icon: "🥠",
    category: "social",
    accent: "from-amber-500/30 to-yellow-500/10",
    trending: true,
    Component: FortuneCookie,
  },
  {
    slug: "fake-fortune-teller",
    title: "Fake Fortune Teller",
    description: "Kristal küre",
    icon: "🔮",
    category: "social",
    accent: "from-purple-500/30 to-fuchsia-500/10",
    Component: FakeFortuneTeller,
  },
  {
    slug: "random-compliment",
    title: "Random Compliment",
    description: "Bir iltifat kap",
    icon: "💖",
    category: "social",
    accent: "from-pink-500/30 to-rose-500/10",
    Component: RandomCompliment,
  },
  {
    slug: "daily-trivia",
    title: "Daily Trivia",
    description: "Bilgi yarışması",
    icon: "🧠",
    category: "games",
    accent: "from-cyan-500/30 to-sky-500/10",
    Component: DailyTrivia,
  },
  {
    slug: "random-avatar",
    title: "Random Avatar",
    description: "Eğlenceli avatar",
    icon: "🎭",
    category: "creative",
    accent: "from-fuchsia-500/30 to-purple-500/10",
    Component: RandomAvatar,
  },
  {
    slug: "ascii-art",
    title: "ASCII Art",
    description: "Metin sanatı",
    icon: "🎨",
    category: "creative",
    accent: "from-emerald-500/30 to-teal-500/10",
    Component: ASCIIArt,
  },
  {
    slug: "meme-viewer",
    title: "Meme Viewer",
    description: "Gülmece",
    icon: "😹",
    category: "social",
    accent: "from-orange-500/30 to-red-500/10",
    trending: true,
    Component: MemeViewer,
  },
  {
    slug: "gif-explorer",
    title: "GIF Explorer",
    description: "Eğlenceli GIF'ler",
    icon: "🎬",
    category: "social",
    accent: "from-indigo-500/30 to-blue-500/10",
    Component: GIFExplorer,
  },
  {
    slug: "keyboard-piano",
    title: "Keyboard Piano",
    description: "Çal ve eğlen",
    icon: "🎹",
    category: "sound",
    accent: "from-rose-500/30 to-pink-500/10",
    Component: KeyboardPiano,
  },
  {
    slug: "virtual-drum",
    title: "Virtual Drum",
    description: "Davul çal",
    icon: "🥁",
    category: "sound",
    accent: "from-orange-500/30 to-amber-500/10",
    Component: VirtualDrum,
  },
  {
    slug: "mini-synth",
    title: "Mini Synth",
    description: "Ses sentezle",
    icon: "🎛️",
    category: "sound",
    accent: "from-violet-500/30 to-purple-500/10",
    Component: MiniSynth,
  },
  {
    slug: "relaxation-sounds",
    title: "Relaxation Sounds",
    description: "Huzur sesi",
    icon: "🌿",
    category: "sound",
    accent: "from-teal-500/30 to-emerald-500/10",
    Component: RelaxationSounds,
  },
  {
    slug: "rain-sounds",
    title: "Rain Sounds",
    description: "Yağmur sesi",
    icon: "🌧️",
    category: "sound",
    accent: "from-sky-500/30 to-cyan-500/10",
    Component: RainSounds,
  },
  {
    slug: "virtual-fireplace",
    title: "Virtual Fireplace",
    description: "Sıcak ateş",
    icon: "🔥",
    category: "visual",
    accent: "from-red-500/30 to-orange-500/10",
    Component: VirtualFireplace,
  },
  {
    slug: "digital-aquarium",
    title: "Digital Aquarium",
    description: "Sanal akvaryum",
    icon: "🐠",
    category: "visual",
    accent: "from-cyan-500/30 to-blue-500/10",
    trending: true,
    Component: DigitalAquarium,
  },
  {
    slug: "zen-mode",
    title: "Zen Mode",
    description: "Sessiz an",
    icon: "🧘",
    category: "visual",
    accent: "from-slate-500/30 to-purple-500/10",
    Component: ZenMode,
  },
  {
    slug: "fireworks",
    title: "Fireworks",
    description: "Havai fişek",
    icon: "🎆",
    category: "visual",
    accent: "from-fuchsia-500/30 to-pink-500/10",
    Component: Fireworks,
  },
  {
    slug: "pixel-painter",
    title: "Pixel Painter",
    description: "Piksel çiz",
    icon: "🟪",
    category: "creative",
    accent: "from-purple-500/30 to-violet-500/10",
    Component: PixelPainter,
  },
  {
    slug: "drawing-board",
    title: "Drawing Board",
    description: "Serbest çizim",
    icon: "✏️",
    category: "creative",
    accent: "from-pink-500/30 to-rose-500/10",
    Component: DrawingBoard,
  },
];

export const MODULE_MAP: Record<string, FunModule> = Object.fromEntries(
  MODULES.map((m) => [m.slug, m])
);

export function randomModule(slugToAvoid?: string): FunModule {
  const pool = MODULES.filter((m) => m.slug !== slugToAvoid);
  return pool[Math.floor(Math.random() * pool.length)];
}
