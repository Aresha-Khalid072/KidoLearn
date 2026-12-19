// This file only has data: categories, lessons and quiz questions.
// To add new data, write it here and then run "node seed.js".

export const categories = [
  // ---------------- 1. ANIMALS ----------------
  {
    name: 'Animals',
    emoji: '🐶',
    color: '#95e06c',
    lessons: [
      { title: 'Dog', text: 'Dog says Woof!', emoji: '🐶' },
      { title: 'Cat', text: 'Cat says Meow!', emoji: '🐱' },
      { title: 'Lion', text: 'Lion roars loudly', emoji: '🦁' },
      { title: 'Fish', text: 'Fish swims in water', emoji: '🐟' },
      { title: 'Elephant', text: 'Elephant has a long trunk', emoji: '🐘' },
      { title: 'Monkey', text: 'Monkey climbs trees', emoji: '🐒' },
      { title: 'Cow', text: 'Cow gives us milk', emoji: '🐄' },
      { title: 'Bird', text: 'Bird flies in the sky', emoji: '🐦' },
    ],
    questions: [
      { question: 'Who roars? 🦁', options: ['Fish', 'Lion', 'Cat'], answer: 'Lion' },
      { question: 'Who swims in water? 🐟', options: ['Dog', 'Lion', 'Fish'], answer: 'Fish' },
      { question: 'Who says Meow? 🐱', options: ['Dog', 'Fish', 'Cat'], answer: 'Cat' },
      { question: 'Who has a long trunk? 🐘', options: ['Elephant', 'Monkey', 'Cow'], answer: 'Elephant' },
      { question: 'Who gives us milk? 🐄', options: ['Bird', 'Cow', 'Dog'], answer: 'Cow' },
      { question: 'Who climbs trees? 🐒', options: ['Fish', 'Elephant', 'Monkey'], answer: 'Monkey' },
      { question: 'Who can fly in the sky? 🐦', options: ['Cow', 'Bird', 'Dog'], answer: 'Bird' },
      { question: 'Who is the king of the jungle?', options: ['Monkey', 'Dog', 'Lion'], answer: 'Lion' },
    ],
  },

  // ---------------- 2. COLORS ----------------
  {
    name: 'Colors',
    emoji: '🎨',
    color: '#ff8fab',
    lessons: [
      { title: 'Red', text: 'Apple is red', emoji: '🍎' },
      { title: 'Yellow', text: 'Banana is yellow', emoji: '🍌' },
      { title: 'Blue', text: 'Sky is blue', emoji: '🔵' },
      { title: 'Green', text: 'Grass is green', emoji: '🟢' },
      { title: 'Orange', text: 'Orange is orange', emoji: '🍊' },
      { title: 'Purple', text: 'Grapes are purple', emoji: '🍇' },
      { title: 'Pink', text: 'Rose is pink', emoji: '🌸' },
      { title: 'White', text: 'Milk is white', emoji: '🥛' },
    ],
    questions: [
      { question: 'Apple is which color? 🍎', options: ['Blue', 'Red', 'Green'], answer: 'Red' },
      { question: 'Sky is which color?', options: ['Yellow', 'Red', 'Blue'], answer: 'Blue' },
      { question: 'Banana is which color? 🍌', options: ['Yellow', 'Purple', 'Pink'], answer: 'Yellow' },
      { question: 'Grass is which color?', options: ['Pink', 'Green', 'Blue'], answer: 'Green' },
      { question: 'Grapes are which color? 🍇', options: ['Pink', 'White', 'Purple'], answer: 'Purple' },
      { question: 'Milk is which color? 🥛', options: ['White', 'Black', 'Red'], answer: 'White' },
      { question: 'Red + Yellow = ?', options: ['Green', 'Orange', 'Blue'], answer: 'Orange' },
      { question: 'Blue + Yellow = ?', options: ['Green', 'Pink', 'Orange'], answer: 'Green' },
    ],
  },

  // ---------------- 3. NUMBERS ----------------
  {
    name: 'Numbers',
    emoji: '🔢',
    color: '#6bcbef',
    lessons: [
      { title: '1', text: 'One star', emoji: '⭐' },
      { title: '2', text: 'Two hearts', emoji: '❤️❤️' },
      { title: '3', text: 'Three balloons', emoji: '🎈🎈🎈' },
      { title: '4', text: 'Four flowers', emoji: '🌸🌸🌸🌸' },
      { title: '5', text: 'Five apples', emoji: '🍎🍎🍎🍎🍎' },
      { title: '6', text: 'Six fish', emoji: '🐟🐟🐟🐟🐟🐟' },
      { title: '7', text: 'Seven stars', emoji: '⭐⭐⭐⭐⭐⭐⭐' },
      { title: '8', text: 'Eight balls', emoji: '⚽⚽⚽⚽⚽⚽⚽⚽' },
      { title: '9', text: 'Nine hearts', emoji: '💛💛💛💛💛💛💛💛💛' },
      { title: '10', text: 'Ten fingers', emoji: '🖐️🖐️' },
    ],
    questions: [
      { question: 'How many stars? ⭐', options: ['1', '2', '3'], answer: '1' },
      { question: 'How many hearts? ❤️❤️', options: ['4', '2', '5'], answer: '2' },
      { question: 'How many balloons? 🎈🎈🎈', options: ['1', '4', '3'], answer: '3' },
      { question: 'How many fish? 🐟🐟🐟🐟🐟🐟', options: ['6', '5', '7'], answer: '6' },
      { question: '2 + 3 = ?', options: ['4', '6', '5'], answer: '5' },
      { question: '5 - 2 = ?', options: ['3', '2', '4'], answer: '3' },
      { question: 'What comes after 6?', options: ['5', '7', '8'], answer: '7' },
      { question: 'Which is the biggest number?', options: ['3', '9', '5'], answer: '9' },
    ],
  },

  // ---------------- 4. ALPHABETS ----------------
  {
    name: 'Alphabets',
    emoji: '🔤',
    color: '#ffd93d',
    lessons: [
      { title: 'A', text: 'A for Apple', emoji: '🍎' },
      { title: 'B', text: 'B for Ball', emoji: '⚽' },
      { title: 'C', text: 'C for Cat', emoji: '🐱' },
      { title: 'D', text: 'D for Dog', emoji: '🐶' },
      { title: 'E', text: 'E for Elephant', emoji: '🐘' },
      { title: 'F', text: 'F for Fish', emoji: '🐟' },
      { title: 'G', text: 'G for Grapes', emoji: '🍇' },
      { title: 'H', text: 'H for House', emoji: '🏠' },
      { title: 'I', text: 'I for Ice cream', emoji: '🍦' },
      { title: 'J', text: 'J for Juice', emoji: '🧃' },
    ],
    questions: [
      { question: 'A for ___ ?', options: ['Apple', 'Ball', 'Cat'], answer: 'Apple' },
      { question: 'B for ___ ?', options: ['Dog', 'Fish', 'Ball'], answer: 'Ball' },
      { question: 'E for ___ ?', options: ['Egg', 'Dog', 'Sun'], answer: 'Egg' },
      { question: 'F for ___ ?', options: ['Apple', 'Fish', 'House'], answer: 'Fish' },
      { question: 'H for ___ ?', options: ['House', 'Cat', 'Ball'], answer: 'House' },
      { question: 'Which letter comes after C?', options: ['B', 'E', 'D'], answer: 'D' },
      { question: 'Which letter comes before F?', options: ['E', 'G', 'D'], answer: 'E' },
      { question: 'J for ___ ?', options: ['Cat', 'Juice', 'Dog'], answer: 'Juice' },
    ],
  },

  // ---------------- 5. FRUITS (new) ----------------
  {
    name: 'Fruits',
    emoji: '🍓',
    color: '#ff9f68',
    lessons: [
      { title: 'Apple', text: 'Apple is red and sweet', emoji: '🍎' },
      { title: 'Banana', text: 'Banana is long and yellow', emoji: '🍌' },
      { title: 'Mango', text: 'Mango is the king of fruits', emoji: '🥭' },
      { title: 'Orange', text: 'Orange gives us vitamin C', emoji: '🍊' },
      { title: 'Grapes', text: 'Grapes grow in bunches', emoji: '🍇' },
      { title: 'Watermelon', text: 'Green outside, red inside', emoji: '🍉' },
      { title: 'Strawberry', text: 'Strawberry is red with tiny seeds', emoji: '🍓' },
      { title: 'Pineapple', text: 'Pineapple has spiky skin', emoji: '🍍' },
    ],
    questions: [
      { question: 'Which fruit is long and yellow? 🍌', options: ['Apple', 'Banana', 'Grapes'], answer: 'Banana' },
      { question: 'Which is the king of fruits? 🥭', options: ['Mango', 'Orange', 'Apple'], answer: 'Mango' },
      { question: 'Which fruit is green outside and red inside?', options: ['Banana', 'Mango', 'Watermelon'], answer: 'Watermelon' },
      { question: 'Which fruit has spiky skin? 🍍', options: ['Pineapple', 'Apple', 'Grapes'], answer: 'Pineapple' },
      { question: 'Which fruit grows in bunches? 🍇', options: ['Orange', 'Grapes', 'Banana'], answer: 'Grapes' },
      { question: 'Which fruit gives us vitamin C? 🍊', options: ['Orange', 'Watermelon', 'Pineapple'], answer: 'Orange' },
      { question: 'Which fruit has tiny seeds outside? 🍓', options: ['Mango', 'Apple', 'Strawberry'], answer: 'Strawberry' },
      { question: 'Which one is NOT a fruit?', options: ['Mango', 'Carrot', 'Apple'], answer: 'Carrot' },
    ],
  },

  // ---------------- 6. SHAPES (new) ----------------
  {
    name: 'Shapes',
    emoji: '🔷',
    color: '#b79ced',
    lessons: [
      { title: 'Circle', text: 'A ball is a circle', emoji: '🔴' },
      { title: 'Square', text: 'A square has 4 equal sides', emoji: '🟦' },
      { title: 'Triangle', text: 'A pizza slice is a triangle', emoji: '🍕' },
      { title: 'Rectangle', text: 'A door is a rectangle', emoji: '🚪' },
      { title: 'Star', text: 'Stars shine at night', emoji: '⭐' },
      { title: 'Heart', text: 'Heart means love', emoji: '❤️' },
      { title: 'Oval', text: 'An egg is an oval', emoji: '🥚' },
      { title: 'Diamond', text: 'A kite is a diamond', emoji: '🪁' },
    ],
    questions: [
      { question: 'How many sides does a triangle have?', options: ['2', '3', '4'], answer: '3' },
      { question: 'How many sides does a square have?', options: ['4', '3', '5'], answer: '4' },
      { question: 'Which shape is round like a ball? 🔴', options: ['Square', 'Triangle', 'Circle'], answer: 'Circle' },
      { question: 'A door has which shape? 🚪', options: ['Rectangle', 'Circle', 'Star'], answer: 'Rectangle' },
      { question: 'An egg has which shape? 🥚', options: ['Square', 'Oval', 'Triangle'], answer: 'Oval' },
      { question: 'Which shape has no corners?', options: ['Square', 'Triangle', 'Circle'], answer: 'Circle' },
      { question: 'Which shape means love?', options: ['Heart', 'Square', 'Oval'], answer: 'Heart' },
      { question: 'A pizza slice has which shape? 🍕', options: ['Circle', 'Triangle', 'Square'], answer: 'Triangle' },
    ],
  },

  // ---------------- 7. BODY PARTS (new) ----------------
  {
    name: 'Body Parts',
    emoji: '🧍',
    color: '#f4a6a6',
    lessons: [
      { title: 'Eyes', text: 'We see with our eyes', emoji: '👀' },
      { title: 'Ears', text: 'We hear with our ears', emoji: '👂' },
      { title: 'Nose', text: 'We smell with our nose', emoji: '👃' },
      { title: 'Mouth', text: 'We eat and talk with our mouth', emoji: '👄' },
      { title: 'Hands', text: 'We hold things with our hands', emoji: '✋' },
      { title: 'Legs', text: 'We walk with our legs', emoji: '🦵' },
      { title: 'Feet', text: 'We stand on our feet', emoji: '🦶' },
      { title: 'Teeth', text: 'We chew food with our teeth', emoji: '🦷' },
    ],
    questions: [
      { question: 'What do we see with? 👀', options: ['Ears', 'Eyes', 'Nose'], answer: 'Eyes' },
      { question: 'What do we hear with? 👂', options: ['Ears', 'Mouth', 'Hands'], answer: 'Ears' },
      { question: 'What do we smell with? 👃', options: ['Eyes', 'Feet', 'Nose'], answer: 'Nose' },
      { question: 'How many eyes do we have?', options: ['1', '2', '3'], answer: '2' },
      { question: 'How many fingers on one hand? ✋', options: ['4', '6', '5'], answer: '5' },
      { question: 'What do we chew food with? 🦷', options: ['Teeth', 'Ears', 'Hands'], answer: 'Teeth' },
      { question: 'What do we walk with? 🦵', options: ['Hands', 'Legs', 'Eyes'], answer: 'Legs' },
      { question: 'What do we talk with?', options: ['Nose', 'Ears', 'Mouth'], answer: 'Mouth' },
    ],
  },

  // ---------------- 8. VEHICLES (new) ----------------
  {
    name: 'Vehicles',
    emoji: '🚗',
    color: '#7fdbda',
    lessons: [
      { title: 'Car', text: 'Car runs on the road', emoji: '🚗' },
      { title: 'Bus', text: 'Bus carries many people', emoji: '🚌' },
      { title: 'Bicycle', text: 'We pedal a bicycle', emoji: '🚲' },
      { title: 'Train', text: 'Train runs on tracks', emoji: '🚆' },
      { title: 'Aeroplane', text: 'Aeroplane flies in the sky', emoji: '✈️' },
      { title: 'Boat', text: 'Boat floats on water', emoji: '⛵' },
      { title: 'Motorcycle', text: 'Motorcycle has two wheels', emoji: '🏍️' },
      { title: 'Helicopter', text: 'Helicopter has a fan on top', emoji: '🚁' },
    ],
    questions: [
      { question: 'Which one flies in the sky? ✈️', options: ['Car', 'Aeroplane', 'Boat'], answer: 'Aeroplane' },
      { question: 'Which one floats on water? ⛵', options: ['Boat', 'Bus', 'Train'], answer: 'Boat' },
      { question: 'Which one runs on tracks? 🚆', options: ['Car', 'Bicycle', 'Train'], answer: 'Train' },
      { question: 'Which one do we pedal? 🚲', options: ['Bicycle', 'Bus', 'Helicopter'], answer: 'Bicycle' },
      { question: 'Which one carries many people? 🚌', options: ['Motorcycle', 'Bus', 'Bicycle'], answer: 'Bus' },
      { question: 'How many wheels does a car have?', options: ['2', '3', '4'], answer: '4' },
      { question: 'Which one has a fan on top? 🚁', options: ['Helicopter', 'Car', 'Boat'], answer: 'Helicopter' },
      { question: 'Which one goes on the road?', options: ['Boat', 'Aeroplane', 'Motorcycle'], answer: 'Motorcycle' },
    ],
  },
]
