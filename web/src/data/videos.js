// The first video is the featured one. "id" is the last part of the YouTube address.
export const videos = [
  {
    id: "sIWzvkcQVX8",
    title: "AI Writes the Code Now. So What Do Software Engineers Do?",
    text: "A happy look at what software engineers still do in 2026.",
    length: "5:05",
  },
  {
    id: "9B7Hz9a4nB4",
    title: "AI Found a Crack in the Internet's Locks. Should You Worry?",
    text: "What AI found in the math behind internet security, and what it means for you.",
    length: "6:19",
  },
  {
    id: "FcxuGdzlvm4",
    title: "Humans vs Robots in 2050: Who Really Wins?",
    text: "Four rounds against the robots of 2050, with grandma, a cardboard box and some real robot history.",
    length: "4:45",
  },
  {
    id: "k4c3xjHgDNY",
    title: "How a Cardboard Box Beat a Robot",
    text: "The true story of a robot, eight marines and a cardboard box.",
    length: "Short",
  },
];

export const coverOf = (id) => `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`;
