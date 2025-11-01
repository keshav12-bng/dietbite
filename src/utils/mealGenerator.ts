// Meal database organized by cuisine and meal type
const mealDatabase = {
  north: {
    breakfast: [
      { name: "Poha with Peanuts & Curry Leaves", calories: 350, protein: 8, carbs: 52, fats: 12, time: "8:00 AM",
        ingredients: ["2 cups flattened rice", "1/4 cup peanuts", "1 tbsp oil", "curry leaves", "turmeric", "green chillies"] },
      { name: "Aloo Paratha with Yogurt", calories: 420, protein: 12, carbs: 58, fats: 16, time: "8:00 AM",
        ingredients: ["2 whole wheat parathas", "2 potatoes", "1 cup yogurt", "butter", "spices", "onions"] },
      { name: "Besan Chilla with Green Chutney", calories: 320, protein: 14, carbs: 42, fats: 10, time: "8:00 AM",
        ingredients: ["1 cup besan (gram flour)", "onions", "tomatoes", "green chillies", "coriander", "mint chutney"] },
      { name: "Upma with Mixed Vegetables", calories: 340, protein: 9, carbs: 48, fats: 12, time: "8:00 AM",
        ingredients: ["1 cup semolina", "mixed vegetables", "curry leaves", "mustard seeds", "cashews", "oil"] },
      { name: "Paneer Bhurji with Whole Wheat Toast", calories: 380, protein: 18, carbs: 45, fats: 14, time: "8:00 AM",
        ingredients: ["150g paneer", "2 whole wheat bread slices", "onions", "tomatoes", "spices", "butter"] },
    ],
    lunch: [
      { name: "Dal Tadka with Brown Rice & Mixed Veg Sabzi", calories: 520, protein: 18, carbs: 78, fats: 14, time: "1:00 PM",
        ingredients: ["1 cup dal (lentils)", "1 cup brown rice", "mixed vegetables", "tomatoes", "onions", "spices"] },
      { name: "Rajma Chawal with Cucumber Raita", calories: 540, protein: 20, carbs: 82, fats: 12, time: "1:00 PM",
        ingredients: ["1 cup rajma (kidney beans)", "1 cup rice", "yogurt", "cucumber", "onions", "spices"] },
      { name: "Chole with 2 Rotis & Onion Salad", calories: 500, protein: 19, carbs: 75, fats: 13, time: "1:00 PM",
        ingredients: ["1.5 cups chickpeas", "2 whole wheat rotis", "onions", "tomatoes", "spices", "salad"] },
      { name: "Palak Paneer with Jeera Rice", calories: 530, protein: 22, carbs: 68, fats: 18, time: "1:00 PM",
        ingredients: ["200g paneer", "2 cups spinach", "1 cup rice", "cream", "onions", "spices"] },
      { name: "Kadhi Pakora with Steamed Rice", calories: 510, protein: 16, carbs: 76, fats: 15, time: "1:00 PM",
        ingredients: ["1 cup yogurt", "besan", "pakoras", "1 cup rice", "curry leaves", "spices"] },
    ],
    dinner: [
      { name: "Paneer Tikka with Whole Wheat Roti & Salad", calories: 480, protein: 22, carbs: 45, fats: 18, time: "8:00 PM",
        ingredients: ["200g paneer", "2 whole wheat rotis", "yogurt", "spices", "mixed salad", "cucumber", "tomatoes"] },
      { name: "Mixed Dal with Vegetable Pulao", calories: 460, protein: 17, carbs: 72, fats: 12, time: "8:00 PM",
        ingredients: ["mixed dal", "basmati rice", "mixed vegetables", "ghee", "spices", "onions"] },
      { name: "Tandoori Roti with Dal Makhani & Salad", calories: 490, protein: 20, carbs: 68, fats: 14, time: "8:00 PM",
        ingredients: ["2 tandoori rotis", "1 cup dal makhani", "cream", "butter", "mixed salad", "lemon"] },
      { name: "Aloo Gobi with 2 Chapatis", calories: 440, protein: 12, carbs: 70, fats: 13, time: "8:00 PM",
        ingredients: ["2 potatoes", "1 cauliflower", "2 chapatis", "tomatoes", "spices", "oil"] },
      { name: "Mushroom Masala with Roti & Raita", calories: 450, protein: 15, carbs: 62, fats: 15, time: "8:00 PM",
        ingredients: ["300g mushrooms", "2 rotis", "yogurt", "onions", "tomatoes", "spices"] },
    ],
  },
  south: {
    breakfast: [
      { name: "Idli with Sambar & Coconut Chutney", calories: 330, protein: 10, carbs: 55, fats: 8, time: "8:00 AM",
        ingredients: ["4 idlis", "sambar", "coconut chutney", "dal", "vegetables", "curry leaves"] },
      { name: "Masala Dosa with Sambar", calories: 380, protein: 9, carbs: 58, fats: 12, time: "8:00 AM",
        ingredients: ["1 dosa", "potato masala", "sambar", "coconut chutney", "onions", "spices"] },
      { name: "Upma with Coconut Chutney", calories: 320, protein: 8, carbs: 48, fats: 10, time: "8:00 AM",
        ingredients: ["1 cup semolina", "curry leaves", "mustard seeds", "coconut chutney", "vegetables", "oil"] },
      { name: "Pesarattu (Green Gram Dosa)", calories: 340, protein: 15, carbs: 50, fats: 9, time: "8:00 AM",
        ingredients: ["green gram", "rice", "ginger", "green chillies", "onions", "curry leaves"] },
      { name: "Pongal with Vada", calories: 420, protein: 12, carbs: 60, fats: 14, time: "8:00 AM",
        ingredients: ["rice", "moong dal", "ghee", "pepper", "cumin", "medu vada"] },
    ],
    lunch: [
      { name: "Sambar Rice with Curd & Papad", calories: 500, protein: 16, carbs: 80, fats: 12, time: "1:00 PM",
        ingredients: ["1 cup rice", "sambar", "dal", "vegetables", "yogurt", "papad"] },
      { name: "Bisi Bele Bath with Raita", calories: 520, protein: 17, carbs: 78, fats: 14, time: "1:00 PM",
        ingredients: ["rice", "toor dal", "mixed vegetables", "tamarind", "spices", "yogurt"] },
      { name: "Lemon Rice with Vegetable Curry", calories: 480, protein: 14, carbs: 75, fats: 13, time: "1:00 PM",
        ingredients: ["1.5 cups rice", "lemon", "peanuts", "curry leaves", "mixed vegetable curry", "spices"] },
      { name: "Curd Rice with Mango Pickle & Appalam", calories: 450, protein: 12, carbs: 72, fats: 11, time: "1:00 PM",
        ingredients: ["1.5 cups rice", "yogurt", "curry leaves", "mango pickle", "appalam", "mustard seeds"] },
      { name: "Rasam Rice with Potato Fry", calories: 490, protein: 13, carbs: 76, fats: 12, time: "1:00 PM",
        ingredients: ["1.5 cups rice", "rasam", "tomatoes", "tamarind", "2 potatoes", "curry leaves"] },
    ],
    dinner: [
      { name: "Vegetable Korma with Appam", calories: 470, protein: 14, carbs: 65, fats: 16, time: "8:00 PM",
        ingredients: ["mixed vegetables", "coconut", "3 appams", "cashews", "spices", "oil"] },
      { name: "Avial with Brown Rice", calories: 440, protein: 12, carbs: 68, fats: 13, time: "8:00 PM",
        ingredients: ["mixed vegetables", "coconut", "1 cup rice", "yogurt", "curry leaves", "coconut oil"] },
      { name: "Tomato Rice with Cucumber Raita", calories: 460, protein: 11, carbs: 72, fats: 12, time: "8:00 PM",
        ingredients: ["1.5 cups rice", "tomatoes", "yogurt", "cucumber", "peanuts", "spices"] },
      { name: "Dosa with Potato Masala & Chutney", calories: 420, protein: 10, carbs: 62, fats: 13, time: "8:00 PM",
        ingredients: ["2 dosas", "potato masala", "coconut chutney", "sambar", "onions", "curry leaves"] },
      { name: "Vegetable Biryani with Raita", calories: 510, protein: 15, carbs: 78, fats: 14, time: "8:00 PM",
        ingredients: ["basmati rice", "mixed vegetables", "yogurt", "spices", "fried onions", "mint"] },
    ],
  },
  mixed: {
    breakfast: [
      { name: "Oats Idli with Sambar", calories: 310, protein: 11, carbs: 48, fats: 8, time: "8:00 AM",
        ingredients: ["oats", "semolina", "yogurt", "sambar", "vegetables", "curry leaves"] },
      { name: "Moong Dal Cheela with Mint Chutney", calories: 330, protein: 16, carbs: 44, fats: 9, time: "8:00 AM",
        ingredients: ["moong dal", "rice", "onions", "tomatoes", "mint chutney", "spices"] },
      { name: "Vegetable Poha Bowl", calories: 340, protein: 9, carbs: 52, fats: 11, time: "8:00 AM",
        ingredients: ["poha", "mixed vegetables", "peanuts", "curry leaves", "lemon", "oil"] },
      { name: "Ragi Dosa with Coconut Chutney", calories: 320, protein: 10, carbs: 50, fats: 8, time: "8:00 AM",
        ingredients: ["ragi flour", "rice flour", "onions", "coconut chutney", "curry leaves", "oil"] },
      { name: "Quinoa Upma with Vegetables", calories: 360, protein: 13, carbs: 48, fats: 12, time: "8:00 AM",
        ingredients: ["quinoa", "mixed vegetables", "curry leaves", "mustard seeds", "nuts", "oil"] },
    ],
    lunch: [
      { name: "Mixed Veg Pulao with Paneer Curry", calories: 530, protein: 20, carbs: 74, fats: 16, time: "1:00 PM",
        ingredients: ["basmati rice", "mixed vegetables", "150g paneer", "tomatoes", "spices", "ghee"] },
      { name: "Brown Rice Bowl with Dal & Sabzi", calories: 510, protein: 18, carbs: 76, fats: 13, time: "1:00 PM",
        ingredients: ["brown rice", "moong dal", "mixed vegetable sabzi", "ghee", "spices", "onions"] },
      { name: "Khichdi with Kadhi & Papad", calories: 480, protein: 16, carbs: 74, fats: 12, time: "1:00 PM",
        ingredients: ["rice", "moong dal", "vegetables", "yogurt kadhi", "papad", "ghee"] },
      { name: "Vegetable Biryani with Raita", calories: 520, protein: 15, carbs: 80, fats: 14, time: "1:00 PM",
        ingredients: ["basmati rice", "mixed vegetables", "yogurt", "spices", "fried onions", "mint"] },
      { name: "Roti Sabzi Combo with Dal", calories: 500, protein: 17, carbs: 72, fats: 14, time: "1:00 PM",
        ingredients: ["2 rotis", "seasonal sabzi", "dal", "salad", "onions", "spices"] },
    ],
    dinner: [
      { name: "Grilled Paneer Wrap with Soup", calories: 450, protein: 24, carbs: 48, fats: 16, time: "8:00 PM",
        ingredients: ["whole wheat wrap", "150g paneer", "vegetables", "tomato soup", "yogurt sauce", "lettuce"] },
      { name: "Vegetable Khichdi with Papad", calories: 420, protein: 14, carbs: 68, fats: 10, time: "8:00 PM",
        ingredients: ["rice", "moong dal", "mixed vegetables", "ghee", "papad", "pickle"] },
      { name: "Stuffed Paratha with Curd & Pickle", calories: 480, protein: 16, carbs: 64, fats: 16, time: "8:00 PM",
        ingredients: ["2 stuffed parathas", "yogurt", "mixed vegetable stuffing", "butter", "pickle", "salad"] },
      { name: "Dal Palak with Jeera Rice", calories: 460, protein: 18, carbs: 70, fats: 12, time: "8:00 PM",
        ingredients: ["dal", "spinach", "1 cup rice", "cumin", "ghee", "spices"] },
      { name: "Vegetable Noodles with Manchurian", calories: 490, protein: 13, carbs: 75, fats: 15, time: "8:00 PM",
        ingredients: ["hakka noodles", "mixed vegetables", "vegetable manchurian", "soy sauce", "ginger", "garlic"] },
    ],
  },
};

const snacks = [
  { name: "Mixed Fruit Bowl", calories: 120, protein: 2, carbs: 28, fats: 1, time: "11:00 AM",
    ingredients: ["apple", "banana", "orange", "grapes", "pomegranate"] },
  { name: "Roasted Makhana (Fox Nuts)", calories: 100, protein: 3, carbs: 18, fats: 2, time: "4:00 PM",
    ingredients: ["makhana", "ghee", "salt", "pepper", "spices"] },
  { name: "Sprouts Salad with Lemon", calories: 130, protein: 8, carbs: 22, fats: 2, time: "11:00 AM",
    ingredients: ["mixed sprouts", "cucumber", "tomatoes", "lemon", "coriander", "chaat masala"] },
  { name: "Roasted Chickpeas", calories: 140, protein: 7, carbs: 24, fats: 3, time: "4:00 PM",
    ingredients: ["chickpeas", "olive oil", "paprika", "salt", "cumin"] },
  { name: "Fruit & Nut Mix", calories: 150, protein: 5, carbs: 18, fats: 8, time: "4:00 PM",
    ingredients: ["almonds", "walnuts", "cashews", "raisins", "dried fruits"] },
];

export const generateWeeklyMealPlan = (userProfile: any) => {
  const cuisine = userProfile.cuisine === 'north' || userProfile.cuisine === 'south' 
    ? userProfile.cuisine 
    : 'mixed';
  
  const mealsPerDay = parseInt(userProfile.mealsPerDay);
  const includeSnacks = mealsPerDay >= 4;
  
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const weekPlan: any = {};

  days.forEach((day, index) => {
    // Select different meals for each day (rotate through available options)
    const breakfastIndex = index % mealDatabase[cuisine].breakfast.length;
    const lunchIndex = index % mealDatabase[cuisine].lunch.length;
    const dinnerIndex = index % mealDatabase[cuisine].dinner.length;

    weekPlan[day] = {
      breakfast: { ...mealDatabase[cuisine].breakfast[breakfastIndex] },
      lunch: { ...mealDatabase[cuisine].lunch[lunchIndex] },
      dinner: { ...mealDatabase[cuisine].dinner[dinnerIndex] },
    };

    // Add snacks if user wants more meals
    if (includeSnacks) {
      const snack1Index = (index * 2) % snacks.length;
      const snack2Index = (index * 2 + 1) % snacks.length;
      weekPlan[day].snack1 = { ...snacks[snack1Index] };
      if (mealsPerDay >= 5) {
        weekPlan[day].snack2 = { ...snacks[snack2Index] };
      }
    }

    // Adjust calories based on goal
    const adjustment = userProfile.goal === 'loss' ? 0.9 : 
                      userProfile.goal === 'gain' ? 1.15 : 
                      userProfile.goal === 'muscle' ? 1.1 : 1;

    Object.keys(weekPlan[day]).forEach(mealType => {
      weekPlan[day][mealType].calories = Math.round(weekPlan[day][mealType].calories * adjustment);
      weekPlan[day][mealType].protein = Math.round(weekPlan[day][mealType].protein * adjustment);
      weekPlan[day][mealType].carbs = Math.round(weekPlan[day][mealType].carbs * adjustment);
      weekPlan[day][mealType].fats = Math.round(weekPlan[day][mealType].fats * adjustment);
    });
  });

  return weekPlan;
};

export const calculateDayTotals = (dayPlan: any) => {
  const meals = Object.values(dayPlan) as any[];
  return {
    calories: meals.reduce((sum, meal) => sum + meal.calories, 0),
    protein: meals.reduce((sum, meal) => sum + meal.protein, 0),
    carbs: meals.reduce((sum, meal) => sum + meal.carbs, 0),
    fats: meals.reduce((sum, meal) => sum + meal.fats, 0),
  };
};

export const generateGroceryList = (weekPlan: any) => {
  const allIngredients = new Set<string>();
  
  Object.values(weekPlan).forEach((day: any) => {
    Object.values(day).forEach((meal: any) => {
      meal.ingredients?.forEach((ingredient: string) => {
        allIngredients.add(ingredient);
      });
    });
  });

  return Array.from(allIngredients).sort();
};
