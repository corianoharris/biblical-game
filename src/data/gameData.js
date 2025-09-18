// Biblical events and their associated content
export const BIBLICAL_EVENTS = [
  {
    id: 1,
    name: "Creation of the World",
    description: "In the beginning, God created the heavens and the earth",
    difficulty: 1
  },
  {
    id: 2,
    name: "The Exodus from Egypt",
    description: "Moses leads the Israelites out of slavery in Egypt",
    difficulty: 2
  },
  {
    id: 3,
    name: "David vs. Goliath",
    description: "A young shepherd defeats a mighty giant with faith",
    difficulty: 3
  },
  {
    id: 4,
    name: "The Crucifixion of Jesus",
    description: "Jesus sacrifices himself for humanity's salvation",
    difficulty: 4
  },
  {
    id: 5,
    name: "The Resurrection",
    description: "Jesus rises from the dead, conquering death forever",
    difficulty: 5
  }
];

// Hangman words/phrases organized by level
export const HANGMAN_DATA = {
  1: [
    { word: "CREATION", hint: "God's act of bringing everything into existence" },
    { word: "GARDEN OF EDEN", hint: "The perfect paradise where Adam and Eve lived" },
    { word: "ADAM", hint: "The first man created by God" },
    { word: "EVE", hint: "The first woman, created from Adam's rib" },
    { word: "TREE OF LIFE", hint: "The tree that grants eternal life" }
  ],
  2: [
    { word: "MOSES", hint: "The prophet who led Israel out of Egypt" },
    { word: "PHARAOH", hint: "The ruler of Egypt who enslaved the Israelites" },
    { word: "RED SEA", hint: "The body of water God parted for the Israelites" },
    { word: "TEN PLAGUES", hint: "God's judgments upon Egypt" },
    { word: "PASSOVER", hint: "The night the angel of death passed over Israel" }
  ],
  3: [
    { word: "DAVID", hint: "The shepherd boy who became king" },
    { word: "GOLIATH", hint: "The Philistine giant warrior" },
    { word: "SLINGSHOT", hint: "David's simple weapon against the giant" },
    { word: "FIVE STONES", hint: "What David gathered from the brook" },
    { word: "PHILISTINES", hint: "The enemies of Israel in this battle" }
  ],
  4: [
    { word: "CALVARY", hint: "The hill where Jesus was crucified" },
    { word: "CROSS", hint: "The instrument of Jesus' sacrifice" },
    { word: "CROWN OF THORNS", hint: "What the soldiers placed on Jesus' head" },
    { word: "FORGIVENESS", hint: "What Jesus offered even to his enemies" },
    { word: "SACRIFICE", hint: "Jesus gave his life as this for humanity" }
  ],
  5: [
    { word: "RESURRECTION", hint: "Jesus' victory over death" },
    { word: "EMPTY TOMB", hint: "What the women found on Easter morning" },
    { word: "ANGEL", hint: "Who announced Jesus had risen" },
    { word: "DISCIPLES", hint: "Jesus' followers who witnessed his return" },
    { word: "ETERNAL LIFE", hint: "The gift Jesus' resurrection offers to all" }
  ]
};

// Trivia questions organized by level
export const TRIVIA_DATA = {
  1: [
    {
      question: "On which day did God create light?",
      options: ["First day", "Second day", "Third day", "Fourth day"],
      correct: 0,
      explanation: "God said 'Let there be light' on the very first day of creation."
    },
    {
      question: "What did God create man from?",
      options: ["Water", "Dust of the ground", "Clay", "Stone"],
      correct: 1,
      explanation: "The LORD God formed man from the dust of the ground and breathed into his nostrils the breath of life."
    },
    {
      question: "What was the name of the tree Adam and Eve were forbidden to eat from?",
      options: ["Tree of Life", "Tree of Knowledge of Good and Evil", "Tree of Wisdom", "Tree of Power"],
      correct: 1,
      explanation: "God commanded them not to eat from the Tree of Knowledge of Good and Evil."
    }
  ],
  2: [
    {
      question: "How many plagues did God send upon Egypt?",
      options: ["Seven", "Ten", "Twelve", "Fifteen"],
      correct: 1,
      explanation: "God sent ten plagues upon Egypt to convince Pharaoh to let the Israelites go."
    },
    {
      question: "What sea did God part for the Israelites to cross?",
      options: ["Dead Sea", "Mediterranean Sea", "Red Sea", "Sea of Galilee"],
      correct: 2,
      explanation: "God parted the Red Sea, allowing the Israelites to cross on dry ground."
    },
    {
      question: "How many years did the Israelites wander in the wilderness?",
      options: ["20 years", "30 years", "40 years", "50 years"],
      correct: 2,
      explanation: "The Israelites wandered in the wilderness for 40 years before entering the Promised Land."
    }
  ],
  3: [
    {
      question: "How tall was Goliath approximately?",
      options: ["6 feet", "7 feet", "8 feet", "9 feet"],
      correct: 3,
      explanation: "Goliath was over nine feet tall, making him a formidable giant warrior."
    },
    {
      question: "What was David's occupation before becoming king?",
      options: ["Farmer", "Shepherd", "Soldier", "Merchant"],
      correct: 1,
      explanation: "David was a shepherd, tending his father's sheep when he was called to face Goliath."
    },
    {
      question: "How many stones did David take from the brook?",
      options: ["Three", "Four", "Five", "Six"],
      correct: 2,
      explanation: "David chose five smooth stones from the brook, though he only needed one."
    }
  ],
  4: [
    {
      question: "Who helped Jesus carry the cross?",
      options: ["Peter", "John", "Simon of Cyrene", "Joseph of Arimathea"],
      correct: 2,
      explanation: "Simon of Cyrene was compelled to help Jesus carry the cross to Calvary."
    },
    {
      question: "What were Jesus' last words on the cross?",
      options: ["'My God, why have you forsaken me?'", "'It is finished'", "'Father, into your hands I commit my spirit'", "'Forgive them, for they know not what they do'"],
      correct: 2,
      explanation: "Jesus' final words were 'Father, into your hands I commit my spirit.'"
    },
    {
      question: "At what time did darkness cover the land during the crucifixion?",
      options: ["9 AM to 12 PM", "12 PM to 3 PM", "3 PM to 6 PM", "6 PM to 9 PM"],
      correct: 1,
      explanation: "From the sixth hour (noon) to the ninth hour (3 PM), darkness covered the whole land."
    }
  ],
  5: [
    {
      question: "On which day of the week did Jesus rise from the dead?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      correct: 2,
      explanation: "Jesus rose on the first day of the week, which we now call Sunday or Easter."
    },
    {
      question: "Who was the first person to see Jesus after his resurrection?",
      options: ["Peter", "John", "Mary Magdalene", "Thomas"],
      correct: 2,
      explanation: "Mary Magdalene was the first to see the risen Jesus at the tomb."
    },
    {
      question: "How many days did Jesus appear to his disciples after his resurrection?",
      options: ["30 days", "40 days", "50 days", "60 days"],
      correct: 1,
      explanation: "Jesus appeared to his disciples for 40 days after his resurrection before ascending to heaven."
    }
  ]
};
