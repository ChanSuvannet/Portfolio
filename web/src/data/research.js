export const research = {
  status: "Current focus · Proposal stage",
  title: "Towards an Explainable Geospatial AI Framework for Land Valuation and Urban Planning Decision Support in Cambodia",
  summary:
    "Land values in Cambodia are hard to know, and a number from an AI model is hard to trust without a reason. " +
    "I am studying how AI and map data can estimate land values, show why each one is high or low, " +
    "and say how sure the model is.",
  next: "The proposal is written. The literature review and data collection come next, so there are no results yet.",
  technologies: ["Python", "XGBoost", "SHAP", "PostGIS", "NestJS", "Angular"],
  town: "A 3D plan of a made-up town with a main road, a market, a school, a health centre and a river. The buttons below show each step of the research on it.",
};

// Each step is one view of the 3D town (see src/town/scene.js).
// labels: "at" is a place in the town, "rise" is how high the label floats. legend: "colours" are names from src/town/colours.js.
export const steps = [
  {
    title: "Estimate",
    question: "What is the land worth?",
    text: "Compare Random Forest and XGBoost with a traditional price model.",
    labels: [{ at: "highest", text: "Higher value", rise: 44 }, { at: "lowest", text: "Lower value", rise: 40 }],
    legend: [{ text: "Estimated land value, low to high", colours: "value" }],
  },
  {
    title: "Explain",
    question: "Why is it high or low?",
    text: "Use SHAP to show what raises or lowers each value.",
    labels: [{ at: "school", reason: true, rise: 38 }, { at: "road", reason: true, rise: 26 }, { at: "river", reason: true, rise: 22 }, { at: "selected", rise: 70 }],
    legend: [{ text: "Raises the value", line: "solid" }, { text: "Lowers the value", line: "dashed" }],
  },
  {
    title: "Test",
    question: "Can we trust it?",
    text: "Test on areas the model has not seen, one at a time, and show how sure it is.",
    labels: [{ at: "tested", text: "Tested on this area", rise: 34 }, { at: "learning", text: "Learns from the others", rise: 40 }],
    legend: [{ text: "Areas it learns from", colours: "learn" }, { text: "Area being tested", colours: "value" }],
  },
  {
    title: "Plan",
    question: "Where are services missing?",
    text: "Find places that are far from schools and health centres.",
    labels: [{ at: "school", text: "School", rise: 34 }, { at: "health", text: "Health centre", rise: 34 }, { at: "remote", text: "Homes far from both", rise: 44 }],
    legend: [{ text: "Homes", colours: "home" }, { text: "Shops and offices", colours: "shop" }, { text: "Public services", colours: "public" }],
  },
];
