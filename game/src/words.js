// Vowel Thief — the word list. Each entry: the word, its category, one short clue.
// All words are 5-8 letters, common English, each with at least two consonants
// the thief leaves visible for free.
export const WORDS = [
  // ANIMALS
  { w: "TIGER", cat: "ANIMALS", clue: "Striped big cat that hunts alone." },
  { w: "EAGLE", cat: "ANIMALS", clue: "Bird of prey with a hooked beak." },
  { w: "DOLPHIN", cat: "ANIMALS", clue: "Clever sea mammal that clicks and whistles." },
  { w: "RABBIT", cat: "ANIMALS", clue: "Long-eared hopper that loves carrots." },
  { w: "MONKEY", cat: "ANIMALS", clue: "Tree-swinging primate with a tail." },
  { w: "PENGUIN", cat: "ANIMALS", clue: "Flightless bird that waddles on ice." },
  { w: "GIRAFFE", cat: "ANIMALS", clue: "The tallest land animal, with a very long neck." },
  { w: "OCTOPUS", cat: "ANIMALS", clue: "Eight-armed sea creature that squirts ink." },
  { w: "JAGUAR", cat: "ANIMALS", clue: "Spotted jungle cat of the Americas." },
  { w: "BADGER", cat: "ANIMALS", clue: "Nocturnal digger with a striped face." },
  { w: "FALCON", cat: "ANIMALS", clue: "The fastest bird in a dive." },
  { w: "BUFFALO", cat: "ANIMALS", clue: "Horned grazer of the plains." },
  { w: "COYOTE", cat: "ANIMALS", clue: "Clever wild dog that howls at night." },
  { w: "HAMSTER", cat: "ANIMALS", clue: "Pocket-sized pet with cheek pouches." },
  { w: "LEOPARD", cat: "ANIMALS", clue: "Spotted cat that drags prey up trees." },
  { w: "SEAHORSE", cat: "ANIMALS", clue: "Tiny fish that swims upright." },
  // FOOD
  { w: "PIZZA", cat: "FOOD", clue: "Flatbread with cheese, tomato and toppings." },
  { w: "BURGER", cat: "FOOD", clue: "A patty served in a bun." },
  { w: "BANANA", cat: "FOOD", clue: "Curved yellow fruit monkeys love." },
  { w: "CARROT", cat: "FOOD", clue: "Orange root vegetable rabbits crave." },
  { w: "CHEESE", cat: "FOOD", clue: "Made from milk, full of holes in cartoons." },
  { w: "POPCORN", cat: "FOOD", clue: "Exploded corn eaten at the movies." },
  { w: "PANCAKE", cat: "FOOD", clue: "Flat breakfast cake, best with syrup." },
  { w: "NOODLE", cat: "FOOD", clue: "Long thin pasta, slurped from a bowl." },
  { w: "AVOCADO", cat: "FOOD", clue: "Green fruit mashed into guacamole." },
  { w: "BISCUIT", cat: "FOOD", clue: "Crunchy baked treat for tea time." },
  { w: "MANGO", cat: "FOOD", clue: "Sweet tropical stone fruit." },
  { w: "POTATO", cat: "FOOD", clue: "Starchy tuber turned into fries." },
  { w: "CUPCAKE", cat: "FOOD", clue: "A tiny cake with frosting on top." },
  { w: "SANDWICH", cat: "FOOD", clue: "Filling pressed between two slices of bread." },
  { w: "STRAWBERRY", cat: "FOOD", clue: "Red heart-shaped berry with seeds outside." },
  { w: "CHOCOLATE", cat: "FOOD", clue: "Sweet brown treat made from cacao." },
  // PLACES
  { w: "CASTLE", cat: "PLACES", clue: "A king's fortified stone home." },
  { w: "BEACH", cat: "PLACES", clue: "Sand, surf and sun by the sea." },
  { w: "FOREST", cat: "PLACES", clue: "A dense woodland full of trees." },
  { w: "DESERT", cat: "PLACES", clue: "Dry land of dunes and very little rain." },
  { w: "ISLAND", cat: "PLACES", clue: "Land completely surrounded by water." },
  { w: "MARKET", cat: "PLACES", clue: "Stalls selling food and goods." },
  { w: "BRIDGE", cat: "PLACES", clue: "A span that carries you over water." },
  { w: "VILLAGE", cat: "PLACES", clue: "A small community smaller than a town." },
  { w: "HARBOUR", cat: "PLACES", clue: "Sheltered water where ships dock." },
  { w: "MEADOW", cat: "PLACES", clue: "A grassy field full of wildflowers." },
  { w: "CANYON", cat: "PLACES", clue: "A deep gorge carved by a river." },
  { w: "LIBRARY", cat: "PLACES", clue: "A building full of books you can borrow." },
  { w: "THEATRE", cat: "PLACES", clue: "A stage where plays are performed." },
  { w: "GARDEN", cat: "PLACES", clue: "A plot where flowers and vegetables grow." },
  // THINGS
  { w: "COMPUTER", cat: "THINGS", clue: "A machine that thinks in ones and zeros." },
  { w: "GUITAR", cat: "THINGS", clue: "Six-string instrument you strum." },
  { w: "ROCKET", cat: "THINGS", clue: "It blasts off to space on fire." },
  { w: "BALLOON", cat: "THINGS", clue: "It floats up when filled with air." },
  { w: "LANTERN", cat: "THINGS", clue: "A portable light with a handle." },
  { w: "MIRROR", cat: "THINGS", clue: "It shows you your own reflection." },
  { w: "KEYBOARD", cat: "THINGS", clue: "You type on its rows of keys." },
  { w: "BACKPACK", cat: "THINGS", clue: "A bag you carry on your shoulders." },
  { w: "TELESCOPE", cat: "THINGS", clue: "It brings faraway stars close." },
  { w: "UMBRELLA", cat: "THINGS", clue: "It keeps the rain off your head." },
  { w: "COMPASS", cat: "THINGS", clue: "Its needle always points north." },
  { w: "CANDLE", cat: "THINGS", clue: "Wax and a wick that lights the dark." },
  { w: "SCISSORS", cat: "THINGS", clue: "Two blades that cut paper." },
  { w: "BICYCLE", cat: "THINGS", clue: "Two wheels powered by pedals." },
  { w: "PYRAMID", cat: "THINGS", clue: "Ancient Egyptian tomb of stone." },
  { w: "VOLCANO", cat: "THINGS", clue: "A mountain that erupts with lava." },
  // NATURE
  { w: "RAINBOW", cat: "NATURE", clue: "Colours arched across the sky after rain." },
  { w: "THUNDER", cat: "NATURE", clue: "The loud rumble that follows lightning." },
  { w: "RIVER", cat: "NATURE", clue: "Flowing water on its way to the sea." },
  { w: "MOUNTAIN", cat: "NATURE", clue: "A very tall peak of rock and snow." },
  { w: "WATERFALL", cat: "NATURE", clue: "Water pouring off a cliff." },
  { w: "SUNSET", cat: "NATURE", clue: "The sky's colours as the sun goes down." },
  { w: "BLIZZARD", cat: "NATURE", clue: "A fierce storm of wind and snow." },
  { w: "CORAL", cat: "NATURE", clue: "Tiny sea animals that build reefs." },
  { w: "PETAL", cat: "NATURE", clue: "One coloured leaf of a flower." },
  { w: "SEASON", cat: "NATURE", clue: "Spring, summer, autumn or winter." },
  { w: "HURRICANE", cat: "NATURE", clue: "A giant spinning storm over warm seas." },
  { w: "GLACIER", cat: "NATURE", clue: "A slow river of ancient ice." },
  // JOBS
  { w: "TEACHER", cat: "JOBS", clue: "Explains lessons in a classroom." },
  { w: "DOCTOR", cat: "JOBS", clue: "Treats the sick and injured." },
  { w: "PILOT", cat: "JOBS", clue: "Flies planes through the sky." },
  { w: "BAKER", cat: "JOBS", clue: "Bakes bread and cakes at dawn." },
  { w: "FARMER", cat: "JOBS", clue: "Grows crops and raises animals." },
  { w: "SINGER", cat: "JOBS", clue: "Performs songs on a stage." },
  { w: "WRITER", cat: "JOBS", clue: "Writes stories and books." },
  { w: "PLUMBER", cat: "JOBS", clue: "Fixes pipes and leaks." },
  { w: "CAPTAIN", cat: "JOBS", clue: "Commands a ship and its crew." },
  { w: "DENTIST", cat: "JOBS", clue: "Looks after your teeth." },
  { w: "JOURNALIST", cat: "JOBS", clue: "Reports the news." },
  { w: "ENGINEER", cat: "JOBS", clue: "Designs bridges, machines and more." },
  // EVERYDAY
  { w: "MORNING", cat: "EVERYDAY", clue: "The first part of the day." },
  { w: "WEEKEND", cat: "EVERYDAY", clue: "Saturday and Sunday together." },
  { w: "BIRTHDAY", cat: "EVERYDAY", clue: "Cake, candles and one year older." },
  { w: "HOLIDAY", cat: "EVERYDAY", clue: "A break from work or school." },
  { w: "JOURNEY", cat: "EVERYDAY", clue: "A long trip from one place to another." },
  { w: "MYSTERY", cat: "EVERYDAY", clue: "Something strange nobody can explain yet." },
  { w: "TREASURE", cat: "EVERYDAY", clue: "Buried gold pirates dream of." },
  { w: "ADVENTURE", cat: "EVERYDAY", clue: "An exciting and risky undertaking." },
  { w: "FRIENDSHIP", cat: "EVERYDAY", clue: "The bond between good friends." },
  { w: "VICTORY", cat: "EVERYDAY", clue: "What you win when the game is yours." },
];

export const VOWELS = ["A", "E", "I", "O", "U"];

/** Pick a word not used yet in this game; reshuffle the pool when exhausted. */
export function pickWord(usedWords) {
  const fresh = WORDS.filter((entry) => !usedWords.has(entry.w));
  const pool = fresh.length > 0 ? fresh : WORDS;
  const entry = pool[Math.floor(Math.random() * pool.length)];
  return entry;
}

/** True when the letter is one of the five vowels. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/** Consonants of a word, in order — the letters the thief leaves free. */
export function consonantsOf(word) {
  return [...word].filter((ch) => !isVowel(ch));
}
