var lastIndex;
var showedIndexes = [];

var recipes = [
  {
    imgUrl: "img/imgpizza.png.avif",
    rating: 4.8,
    reviews: 356,
    prepTime: 60,
    cookTime: 15,
    servings: "2 people",
    difficulty: "Beginner",
    cuisine: "Italian",
    title: "Margherita Pizza",
    description:
      "Classic Italian pizza with tomato sauce, mozzarella, and fresh basil",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "1 cup mozzarella",
      "Fresh basil",
      "1 tbsp olive oil",
    ],
    instructions: [
      "Preheat oven to 475°F.",
      "Roll out the dough.",
      "Spread sauce and cheese.",
      "Bake for 12-15 minutes.",
    ],
    nutritionContent: {
      Calories: "320",
      Protein: "14",
      Carbohydrates: "38",
      Fat: "12",
      Fiber: "3",
      Sodium: "4",
    },
    chifeTips: ["Use fresh mozzarella", "Preheat the oven well"],
    over45min: function () {
      return this.prepTime > 45;
    },
  },
  {
    imgUrl: "img/chiken.png.avif",
    rating: 4.9,
    reviews: 512,
    prepTime: 50,
    cookTime: 60,
    servings: "4 people",
    difficulty: "Intermediate",
    cuisine: "Indian",
    title: "Chicken Tikka Masala",
    description: "Tender chicken cooked in a creamy spiced tomato curry sauce",
    ingredients: [
      "1 lb chicken",
      "1 cup yogurt",
      "1 cup tomato sauce",
      "1/2 cup cream",
    ],
    instructions: [
      "Marinate chicken.",
      "Cook onion and garlic.",
      "Add chicken and sauce.",
      "Simmer for 20 mins.",
    ],
    nutritionContent: {
      Calories: "420",
      Protein: "32",
      Carbohydrates: "18",
      Fat: "24",
      Fiber: "4",
      Sodium: "7",
    },
    chifeTips: ["Marinate for deeper flavor", "Serve with basmati rice"],
    over45min: function () {
      return this.prepTime > 45;
    },
  },
  {
    imgUrl: "img/imgi_2_photo-1509722747041-616f39b57569.avif",
    rating: 4.2,
    reviews: 612,
    prepTime: 60,
    cookTime: 62,
    servings: "15 people",
    difficulty: "Intermediate",
    cuisine: "Indian",
    title: "Caprese Sandwich",
    description: "Tender chicken cooked in a creamy spiced tomato curry sauce",
    ingredients: [
      "1 lb chicken",
      "1 cup yogurt",
      "1 cup tomato sauce",
      "1/2 cup cream",
    ],
    instructions: [
      "Marinate chicken.",
      "Cook onion and garlic.",
      "Add chicken and sauce.",
      "Simmer for 12 mins.",
    ],
    nutritionContent: {
      Calories: "20",
      Protein: "30",
      Carbohydrates: "17",
      Fat: "64",
      Fiber: "42",
      Sodium: "17",
    },
    chifeTips: ["Marinate for deeper flavor", "Serve with basmati rice"],
    over45min: function () {
      return this.prepTime > 50;
    },
  },
  {
    imgUrl: "img/imgi_2_photo-1547592166-23ac45744acd.avif",
    rating: 4.9,
    reviews: 512,
    prepTime: 50,
    cookTime: 60,
    servings: "4 people",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    title: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Cook onion and garlic.",
      "Add chicken and sauce.",
      "Simmer for 20 mins.",
    ],
    nutritionContent: {
      Calories: "420",
      Protein: "32",
      Carbohydrates: "18",
      Fat: "24",
      Fiber: "4",
      Sodium: "7",
    },
    chifeTips: ["Marinate for deeper flavor", "Serve with basmati rice"],
    over45min: function () {
      return this.prepTime > 45;
    },
  },
];

function changeRecipe() {
  if (showedIndexes.length >= recipes.length) {
    showedIndexes = [];
  }

  var randomIndex = Math.floor(Math.random() * recipes.length);

  if (recipes.length > 1) {
    while (lastIndex === randomIndex || showedIndexes.includes(randomIndex)) {
      randomIndex = Math.floor(Math.random() * recipes.length);
    }
  }

  lastIndex = randomIndex;
  showedIndexes.push(randomIndex);
  displayRecipe(randomIndex);
}

function displayRecipe(index) {
  var recipe = recipes[index];

  document.querySelector("#main-img img").src = recipe.imgUrl;
  document.querySelector(".img-poisi h5").innerHTML =
    `<i class="fa-solid fa-star" style="color: #FFD43B"></i> ${recipe.rating} (${recipe.reviews} reviews)`;

  var stats = document.querySelectorAll(".ppp .cardd h5");
  stats[0].innerText = recipe.prepTime + " min";
  stats[1].innerText = recipe.cookTime + " min";
  stats[2].innerText = recipe.servings;

  document.getElementById("main-title").innerText = recipe.title;
  document.getElementById("main-desc").innerText = recipe.description;
  var badges = document.querySelectorAll(".text-start.d-flex.gap-4 p");
  badges[0].innerText = recipe.difficulty;
  badges[1].innerText = recipe.cuisine;

  var alertBox = document.querySelector(".ex-time");
  if (recipe.over45min()) {
    alertBox.classList.replace("d-none", "d-flex");
  } else {
    alertBox.classList.replace("d-flex", "d-none");
  }

  document.querySelector("#nav-home .caption").innerHTML = generateList(
    recipe.ingredients,
  );
  document.querySelector("#nav-profile .caption-two").innerHTML = generateList(
    recipe.instructions,
  );

  var nutritionValues = [
    recipe.nutritionContent.Calories + " kcal",
    recipe.nutritionContent.Protein + "g",
    recipe.nutritionContent.Carbohydrates + "g",
    recipe.nutritionContent.Fat + "g",
    recipe.nutritionContent.Fiber + "g",
    recipe.nutritionContent.Sodium + "mg",
  ];
  var h4s = document.querySelectorAll("#nav-contact h4");
  for (var i = 0; i < h4s.length; i++) {
    if (h4s[i]) h4s[i].innerText = nutritionValues[i];
  }

  var tipsHTML = "";
  for (var i = 0; i < recipe.chifeTips.length; i++) {
    tipsHTML += `
            <div class="tips-1 text-start mt-3 d-flex gap-2 align-items-center mb-4">
                <div class="align-items-center"><i class="fa-solid fa-check" style="color: white"></i></div>
                <div><h6 class="my-auto">${recipe.chifeTips[i]}</h6></div>
            </div>`;
  }
  document.querySelector(".tips").innerHTML = tipsHTML;
}

function generateList(items) {
  var html = "";
  for (var i = 0; i < items.length; i++) {
    html += `<div class="d-flex gap-2"><p>${i + 1}</p><span>${items[i]}</span></div>`;
  }
  return html;
}

changeRecipe();
