/*const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🧠 In-memory user storage
let userProfile = {};

// 🍽️ Meal database
const meals = {
  "weight loss": {
    veg: [
      { name: "Paneer Salad", calories: 350, protein: "20g" },
      { name: "Moong Dal Chilla", calories: 300, protein: "18g" },
      { name: "Vegetable Upma", calories: 280, protein: "10g" }
    ],
    "non-veg": [
      { name: "Grilled Chicken Salad", calories: 400, protein: "30g" },
      { name: "Boiled Eggs + Veggies", calories: 250, protein: "22g" }
    ]
  },
  "muscle gain": {
    veg: [
      { name: "Paneer Bhurji + Roti", calories: 500, protein: "25g" },
      { name: "Dal + Rice + Curd", calories: 600, protein: "22g" },
      { name: "Soya Chunk Curry", calories: 550, protein: "30g" }
    ],
    "non-veg": [
      { name: "Chicken + Rice Bowl", calories: 650, protein: "35g" },
      { name: "Egg Omelette + Toast", calories: 450, protein: "28g" }
    ]
  }
};

app.post("/webhook", (req, res) => {
  const params = req.body.queryResult.parameters;
  const intentName = req.body.queryResult.intent.displayName;
  const sessionId = req.body.session;

  console.log("Incoming:", params, "| Intent:", intentName);

  // 🧠 Initialize memory
  if (!userProfile[sessionId]) {
    userProfile[sessionId] = {};
  }

  // 🧠 Store user preferences
  if (params.goal) userProfile[sessionId].goal = params.goal;
  if (params.diet) userProfile[sessionId].diet = params.diet;

  const goal = params.goal || userProfile[sessionId].goal || "muscle gain";
  const diet = params.diet || userProfile[sessionId].diet || "veg";
  const meal_type = params.meal_type || "lunch";

  // 🔥 WEEKLY PLAN (UPDATED CLEAN FORMAT)
  if (intentName === "weekly_plan") {
    const plan = `
📅 Weekly Diet Plan (${goal} - ${diet})

🍽️ Monday: Paneer + Roti  
🍽️ Tuesday: Dal + Rice  
🍽️ Wednesday: Soya Chunk Curry  
🍽️ Thursday: Vegetable Upma  
🍽️ Friday: Paneer Bhurji  
🍽️ Saturday: Moong Dal Chilla  
🍽️ Sunday: Balanced Light Meal  

👉 Want daily meal suggestions too?
`;

    return res.json({ fulfillmentText: plan });
  }

  // 🎯 Select random meal
  const goalMeals = meals[goal] || meals["muscle gain"];
  const options = goalMeals[diet] || goalMeals["veg"];
  const selectedMeal = options[Math.floor(Math.random() * options.length)];

  // 🎨 Dynamic response style
  const intros = [
    `Here’s a great ${meal_type} option for you:`,
    `Based on your goal, try this ${meal_type}:`,
    `I recommend this ${meal_type} for your plan:`
  ];

  const intro = intros[Math.floor(Math.random() * intros.length)];

  const responseText = `
${intro}

🥗 Meal: ${selectedMeal.name}  
🔥 Calories: ${selectedMeal.calories} kcal  
💪 Protein: ${selectedMeal.protein}

👉 Want another option, a weekly plan, or change your goal?
`;

  res.json({
    fulfillmentText: responseText
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});*/

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// 🧠 Memory store
let userProfile = {};

// 🍽️ Meal database
const meals = {
  "weight loss": {
    veg: [
      { name: "Paneer Salad", calories: 350, protein: "20g" },
      { name: "Moong Dal Chilla", calories: 300, protein: "18g" },
      { name: "Vegetable Upma", calories: 280, protein: "10g" }
    ],
    "non-veg": [
      { name: "Grilled Chicken Salad", calories: 400, protein: "30g" },
      { name: "Boiled Eggs + Veggies", calories: 250, protein: "22g" }
    ]
  },
  "muscle gain": {
    veg: [
      { name: "Paneer Bhurji + Roti", calories: 500, protein: "25g" },
      { name: "Dal + Rice + Curd", calories: 600, protein: "22g" },
      { name: "Soya Chunk Curry", calories: 550, protein: "30g" }
    ],
    "non-veg": [
      { name: "Chicken + Rice Bowl", calories: 650, protein: "35g" },
      { name: "Egg Omelette + Toast", calories: 450, protein: "28g" }
    ]
  }
};

// 🚀 WEBHOOK
app.post("/webhook", (req, res) => {
  try {
    const body = req.body || {};

    const input =
      body?.queryResult?.queryText ||
      body?.message ||
      "";

    const sessionId = body?.session || "default";

    console.log("User Input:", input);

    const text = input.toLowerCase().trim();

    // 🧠 Init session
    if (!userProfile[sessionId]) {
      userProfile[sessionId] = {
        goal: "muscle gain",
        diet: "veg"
      };
    }

    const profile = userProfile[sessionId];

    // ❌ VALID INPUT CHECK (IMPORTANT)
    const isValidInput =
      text.includes("weight") ||
      text.includes("muscle") ||
      text.includes("veg") ||
      text.includes("non") ||
      text.includes("week") ||
      text.includes("plan") ||
      text.includes("meal") ||
      text.includes("food") ||
      text.includes("diet");

    if (!isValidInput) {
      return res.json({
        fulfillmentText: `
🤔 I didn't understand that.

Try:
• "weight loss veg"
• "muscle gain veg"
• "weekly plan"
`
      });
    }

    // 🎯 Detect goal
    if (text.includes("weight loss")) profile.goal = "weight loss";
    if (text.includes("muscle")) profile.goal = "muscle gain";

    // 🥗 Detect diet
    if (text.includes("non") || text.includes("chicken") || text.includes("egg")) {
      profile.diet = "non-veg";
    }

    if (text.includes("veg")) {
      profile.diet = "veg";
    }

    // 📅 Weekly plan
    if (text.includes("week") || text.includes("plan")) {
      return res.json({
        fulfillmentText: `
📅 Weekly Diet Plan (${profile.goal} - ${profile.diet})

🍽️ Monday: Paneer + Roti  
🍽️ Tuesday: Dal + Rice  
🍽️ Wednesday: Soya Curry  
🍽️ Thursday: Upma  
🍽️ Friday: Paneer Bhurji  
🍽️ Saturday: Chilla  
🍽️ Sunday: Light Meal  

👉 Want a custom meal?
`
      });
    }

    // 🍽️ Meal recommendation
    const goalMeals = meals[profile.goal];
    const options = goalMeals[profile.diet];

    const selectedMeal =
      options[Math.floor(Math.random() * options.length)];

    return res.json({
      fulfillmentText: `
🍽️ Meal Recommendation

🥗 Meal: ${selectedMeal.name}  
🔥 Calories: ${selectedMeal.calories} kcal  
💪 Protein: ${selectedMeal.protein}

👉 Try: "weight loss veg" or "weekly plan"
`
    });

  } catch (error) {
    console.error("Backend Error:", error);

    return res.status(200).json({
      fulfillmentText: "⚠️ Server error handled safely."
    });
  }
});

// 🚀 START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});