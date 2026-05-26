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

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());

// 🧠 In-memory storage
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

// 🚀 MAIN WEBHOOK (THIS IS WHERE YOUR CODE GOES)
app.post("/webhook", (req, res) => {
  try {
    const body = req.body || {};

    const params = body?.queryResult?.parameters || {};

    const intentName =
      body?.queryResult?.intent?.displayName || "unknown";

    const sessionId = body?.session || "default";

    console.log("Incoming:", params, "| Intent:", intentName);

    // 🧠 Create session memory
    if (!userProfile[sessionId]) {
      userProfile[sessionId] = {};
    }

    // 🧠 Store user preferences
    if (params.goal) userProfile[sessionId].goal = params.goal;
    if (params.diet) userProfile[sessionId].diet = params.diet;

    const goal = params.goal || userProfile[sessionId].goal || "muscle gain";
    const diet = params.diet || userProfile[sessionId].diet || "veg";

    // ❌ Safe fallback
    if (intentName === "unknown") {
      return res.json({
        fulfillmentText: "No intent found. Please try again."
      });
    }

    // 📅 Weekly plan intent
    if (intentName === "weekly_plan") {
      return res.json({
        fulfillmentText: `
📅 Weekly Diet Plan (${goal} - ${diet})

🍽️ Monday: Paneer + Roti  
🍽️ Tuesday: Dal + Rice  
🍽️ Wednesday: Soya Curry  
🍽️ Thursday: Upma  
🍽️ Friday: Paneer Bhurji  
🍽️ Saturday: Chilla  
🍽️ Sunday: Light Meal  
`
      });
    }

    // 🍽️ Meal selection
    const goalMeals = meals[goal] || meals["muscle gain"];
    const options = goalMeals[diet] || goalMeals["veg"];

    const selectedMeal =
      options[Math.floor(Math.random() * options.length)];

    return res.json({
      fulfillmentText: `
🍽️ Meal: ${selectedMeal.name}
🔥 Calories: ${selectedMeal.calories}
💪 Protein: ${selectedMeal.protein}

👉 Want more options or weekly plan?
`
    });

  } catch (err) {
    console.error("CRASH:", err);

    return res.status(200).json({
      fulfillmentText: "Server recovered from error"
    });
  }
});

// 🚀 SERVER START (IMPORTANT FOR RENDER)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});