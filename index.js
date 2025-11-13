const express = require("express");
const bodyParser = require("body-parser");
const { WebhookClient } = require("dialogflow-fulfillment");

const app = express();
app.use(bodyParser.json());

app.post("/webhook", (req, res) => {
  const agent = new WebhookClient({ request: req, response: res });

  function recommendOutfit(agent) {
    const occasion = agent.parameters.occasion || "casual";
    const weather = agent.parameters.weather || "normal";
    const budget = agent.parameters.budget?.amount || agent.parameters.budget || 2000;

    let suggestion = "";

    if (occasion.includes("party") && weather.includes("hot")) {
      suggestion = "Try a cotton shirt with chinos and loafers — stylish yet cool!";
    } else if (occasion.includes("office") && weather.includes("cold")) {
      suggestion = "Go for a wool blazer with formal pants and a shirt — professional and warm.";
    } else if (budget < 2000) {
      suggestion = "Jeans and a comfy T-shirt — simple and affordable!";
    } else {
      suggestion = "Maybe try chinos and a polo shirt — smart and comfortable.";
    }

    agent.add(suggestion);
  }

  const intentMap = new Map();
  intentMap.set("Recommendation Intent", recommendOutfit);
  agent.handleRequest(intentMap);
});

app.get("/", (req, res) => {
  res.send("Outfit Bot Webhook is running!");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
