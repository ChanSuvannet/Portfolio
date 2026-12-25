// Colours of the Research town. The city stays black, white and charcoal; colour is kept for meaning.
// "value" runs from the lowest to the highest estimate. home, shop and public were checked for colour blindness.
export const colours = {
  light: {
    ink: "#1b1a1a", outline: "#1b1a1a", halo: "#ffffff", city: "#ffffff", cityLine: "#c4bebb", plate: "#fbfaf9", plateLine: "#a39c99", floorLine: "#8d8683",
    shadow: "#4a4350", shadowOpacity: 0.2, water: "#d5e4ea", ripple: "#a9c3cd", flood: "#4d8fb0", green: "#dbe5cf", tree: "#a3bd8f",
    blank: "#ffffff", learn: "#cfc9c6", strong: "#57514f",
    value: ["#fbe0bb", "#f5bd80", "#e8924a", "#cf6a26", "#a04a12"],
    home: "#e6b849", shop: "#e2643e", public: "#5b9ade", circleOpacity: 0.14,
  },
  dark: {
    ink: "#f5f3f2", outline: "#cdc7c4", halo: "#1b1a1a", city: "#353232", cityLine: "#575251", plate: "#312e2e", plateLine: "#6b6563", floorLine: "#8b8481",
    shadow: "#000000", shadowOpacity: 0.42, water: "#243a45", ripple: "#41606e", flood: "#6fb1d1", green: "#3b4733", tree: "#66805a",
    blank: "#4a4645", learn: "#5e5957", strong: "#d9d4d1",
    value: ["#6b3c1b", "#94521f", "#c06f30", "#e6954f", "#ffc48c"],
    home: "#c9942b", shop: "#d8593a", public: "#4a90dd", circleOpacity: 0.2,
  },
};
