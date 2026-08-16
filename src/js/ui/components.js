/*
--------------------------------------------------------------
Loading & Empty States
--------------------------------------------------------------
*/

// الدائرة بتاعة التحميل
const createLoadingSpinner = () => {
  return `
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
  `;
};

// لو مافيش نتائج
const createEmptyState = (
  title = "No recipes found",
  subtitle = "Try searching for something else",
) => {
  return `
    <div class="flex flex-col items-center justify-center py-12 text-center">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
      </div>
      <p class="text-gray-500 text-lg">${title}</p>
      <p class="text-gray-400 text-sm mt-2">${subtitle}</p>
    </div>
  `;
};

/*
--------------------------------------------------------------
Categories
--------------------------------------------------------------
*/

// خريطة الألوان والأيقونات بتاع كل فئة
const categoryStyles = {
  Beef: {
    bg: "from-red-50 to-rose-50",
    border: "border-red-200 hover:border-red-400",
    iconFrom: "from-red-400",
    iconTo: "to-rose-500",
    text: "text-red-600",
    icon: "fa-drumstick-bite",
  },
  Chicken: {
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200 hover:border-amber-400",
    iconFrom: "from-amber-400",
    iconTo: "to-orange-500",
    text: "text-amber-600",
    icon: "fa-drumstick-bite",
  },
  Dessert: {
    bg: "from-pink-50 to-rose-50",
    border: "border-pink-200 hover:border-pink-400",
    iconFrom: "from-pink-400",
    iconTo: "to-rose-500",
    text: "text-pink-600",
    icon: "fa-cake-candles",
  },
  Lamb: {
    bg: "from-orange-50 to-amber-50",
    border: "border-orange-200 hover:border-orange-400",
    iconFrom: "from-orange-400",
    iconTo: "to-amber-500",
    text: "text-orange-600",
    icon: "fa-drumstick-bite",
  },
  Miscellaneous: {
    bg: "from-slate-50 to-gray-50",
    border: "border-slate-200 hover:border-slate-400",
    iconFrom: "from-slate-400",
    iconTo: "to-gray-500",
    text: "text-slate-600",
    icon: "fa-bowl-rice",
  },
  Pasta: {
    bg: "from-yellow-50 to-amber-50",
    border: "border-yellow-200 hover:border-yellow-400",
    iconFrom: "from-yellow-400",
    iconTo: "to-amber-500",
    text: "text-yellow-600",
    icon: "fa-bowl-food",
  },
  Pork: {
    bg: "from-rose-50 to-red-50",
    border: "border-rose-200 hover:border-rose-400",
    iconFrom: "from-rose-400",
    iconTo: "to-red-500",
    text: "text-rose-600",
    icon: "fa-bacon",
  },
  Seafood: {
    bg: "from-cyan-50 to-blue-50",
    border: "border-cyan-200 hover:border-cyan-400",
    iconFrom: "from-cyan-400",
    iconTo: "to-blue-500",
    text: "text-cyan-600",
    icon: "fa-fish",
  },
  Side: {
    bg: "from-green-50 to-emerald-50",
    border: "border-green-200 hover:border-green-400",
    iconFrom: "from-green-400",
    iconTo: "to-emerald-500",
    text: "text-green-600",
    icon: "fa-plate-wheat",
  },
  Starter: {
    bg: "from-teal-50 to-cyan-50",
    border: "border-teal-200 hover:border-teal-400",
    iconFrom: "from-teal-400",
    iconTo: "to-cyan-500",
    text: "text-teal-600",
    icon: "fa-utensils",
  },
  Vegan: {
    bg: "from-emerald-50 to-green-50",
    border: "border-emerald-200 hover:border-emerald-400",
    iconFrom: "from-emerald-400",
    iconTo: "to-green-500",
    text: "text-emerald-600",
    icon: "fa-leaf",
  },
  Vegetarian: {
    bg: "from-lime-50 to-green-50",
    border: "border-lime-200 hover:border-lime-400",
    iconFrom: "from-lime-400",
    iconTo: "to-green-500",
    text: "text-lime-600",
    icon: "fa-seedling",
  },
};

// تجيب ستايل الفئة ولو مش موجودة ترجع ستايل افتراضي
const getCategoryStyle = (categoryName) => {
  return (
    categoryStyles[categoryName] || {
      bg: "from-emerald-50 to-teal-50",
      border: "border-emerald-200 hover:border-emerald-400",
      iconFrom: "from-emerald-400",
      iconTo: "to-green-500",
      text: "text-emerald-600",
      icon: "fa-utensils",
    }
  );
};

// بتاع كرت الفئة الوحده
const createCategoryCard = (category) => {
  const style = getCategoryStyle(category.name);
  return `
    <div
      class="category-card bg-gradient-to-br ${style.bg} rounded-xl p-3 border ${style.border} hover:shadow-md cursor-pointer transition-all group"
      data-category="${category.name}"
    >
      <div class="flex items-center gap-2.5">
        <div
          class="text-white w-9 h-9 bg-gradient-to-br ${style.iconFrom} ${style.iconTo} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
        >
          <i class="fa-solid ${style.icon}"></i>
        </div>
        <div>
          <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
        </div>
      </div>
    </div>
  `;
};

// تعرض كل الفئات
const displayCategories = (categories) => {
  const container = document.getElementById("categories-grid");
  if (!categories || categories.length === 0) {
    container.innerHTML = createEmptyState("No categories found", "");
    return;
  }
  container.innerHTML = categories.map(createCategoryCard).join("");
};

/*
--------------------------------------------------------------
Areas
--------------------------------------------------------------
*/

// بتاع زرار فلترة على حسب المنطقه
const createAreaButton = (areaName = "", isActive = false) => {
  const activeClasses = "bg-emerald-600 text-white hover:bg-emerald-700";
  const inactiveClasses = "bg-gray-100 text-gray-700 hover:bg-gray-200";
  return `
    <button
      class="area-filter-btn px-4 py-2 ${isActive ? activeClasses : inactiveClasses} rounded-full font-medium text-sm whitespace-nowrap transition-all"
      data-area="${areaName}"
    >
      ${areaName || "All Cuisines"}
    </button>
  `;
};

// تعرض كل ازرار الفلتره على حسب المنطقه
const displayAreaFilters = (areas, activeArea = "") => {
  const container = document.getElementById("cuisine-filters");
  const allButton = createAreaButton("", activeArea === "");
  const areaButtons = areas
    .map((area) => createAreaButton(area.name, area.name === activeArea))
    .join("");
  container.innerHTML = allButton + areaButtons;
};

/*
--------------------------------------------------------------
Meal Cards
--------------------------------------------------------------
*/

// تعمل وصف مختصر للوجبة
const getMealDescription = (meal, maxLength = 100) => {
  const firstStep =
    meal.instructions && meal.instructions.length > 0
      ? meal.instructions[0]
      : "Delicious recipe to try!";

  if (firstStep.length <= maxLength) {
    return firstStep;
  }
  return firstStep.slice(0, maxLength).trim() + "...";
};

// بتاع كرت الوجبه
const createMealCard = (meal) => {
  return `
    <div
      class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
      data-meal-id="${meal.id}"
    >
      <div class="relative h-48 overflow-hidden">
        <img
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src="${meal.thumbnail}"
          alt="${meal.name}"
          loading="lazy"
        />
        <div class="absolute bottom-3 left-3 flex gap-2">
          <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
            ${meal.category || ""}
          </span>
          <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
            ${meal.area || "International"}
          </span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
          ${meal.name}
        </h3>
        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          ${getMealDescription(meal)}
        </p>
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category || ""}
          </span>
          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area || "International"}
          </span>
        </div>
      </div>
    </div>
  `;
};

// بتاع كرت الوجبه لكن على شكل قائمة
const createMealListCard = (meal) => {
  return `
    <div
      class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex"
      data-meal-id="${meal.id}"
    >
      <div class="w-40 h-32 flex-shrink-0 overflow-hidden">
        <img
          class="w-full h-full object-cover"
          src="${meal.thumbnail}"
          alt="${meal.name}"
          loading="lazy"
        />
      </div>
      <div class="p-4 flex flex-col justify-center flex-1">
        <h3 class="text-base font-bold text-gray-900 mb-1 line-clamp-1">
          ${meal.name}
        </h3>
        <p class="text-xs text-gray-600 mb-3 line-clamp-2">
          ${getMealDescription(meal)}
        </p>
        <div class="flex items-center gap-4 text-xs">
          <span class="font-semibold text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category || ""}
          </span>
          <span class="font-semibold text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area || "International"}
          </span>
        </div>
      </div>
    </div>
  `;
};

// تعرض الوجبه حسب شكل العرض
const displayMeals = (meals, viewMode = "grid") => {
  const container = document.getElementById("recipes-grid");
  const countText = document.getElementById("recipes-count");

  if (!meals || meals.length === 0) {
    container.className = "grid grid-cols-4 gap-5";
    container.innerHTML = createEmptyState();
    countText.textContent = "Showing 0 recipes";
    return;
  }

  if (viewMode === "list") {
    container.className = "grid grid-cols-2 gap-4";
    container.innerHTML = meals.map(createMealListCard).join("");
  } else {
    container.className = "grid grid-cols-4 gap-5";
    container.innerHTML = meals.map(createMealCard).join("");
  }

  countText.textContent = `Showing ${meals.length} recipes`;
};

/*
--------------------------------------------------------------
Meal Details
--------------------------------------------------------------
*/

// بتاع مكون واحد
const createIngredientItem = (item) => {
  return `
    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
      <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
      <span class="text-gray-700">
        <span class="font-medium text-gray-900">${item.measure}</span> ${item.ingredient}
      </span>
    </div>
  `;
};

// بتاع خطوة تحضير واحدة
const createInstructionStep = (step, index) => {
  return `
    <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
      <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
        ${index + 1}
      </div>
      <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
    </div>
  `;
};

// تعرض صفحة تفاصيل الوجبه
const displayMealDetails = (meal) => {
  const heroImage = document.getElementById("meal-hero-image");
  heroImage.src = meal.thumbnail;
  heroImage.alt = meal.name;

  document.getElementById("meal-hero-title").textContent = meal.name;

  const badgesContainer = document.getElementById("meal-hero-badges");
  const badges = [meal.category, meal.area].filter(Boolean);
  badgesContainer.innerHTML = badges
    .map(
      (badge, index) => `
        <span class="px-3 py-1 ${
          index === 0 ? "bg-emerald-500" : "bg-blue-500"
        } text-white text-sm font-semibold rounded-full">${badge}</span>
      `,
    )
    .join("");

  document.getElementById("hero-servings").textContent = "—";
  document.getElementById("hero-calories").textContent = "Calculating...";

  const ingredientsList = document.getElementById("ingredients-list");
  ingredientsList.innerHTML = meal.ingredients
    .map(createIngredientItem)
    .join("");
  document.getElementById("ingredients-count").textContent =
    `${meal.ingredients.length} items`;

  const instructionsList = document.getElementById("instructions-list");
  instructionsList.innerHTML = meal.instructions
    .map((step, index) => createInstructionStep(step, index))
    .join("");

  const videoSection = document.getElementById("video-section");
  const videoIframe = document.getElementById("video-iframe");
  if (meal.youtube) {
    const videoId = meal.youtube.split("v=")[1];
    videoIframe.src = `https://www.youtube.com/embed/${videoId}`;
    videoSection.style.display = "";
  } else {
    videoSection.style.display = "none";
  }

  document.getElementById("log-meal-btn").dataset.mealId = meal.id;
  document.getElementById("nutrition-facts-container").innerHTML =
    createLoadingSpinner();
};

// القيم اليوميه لكل عنصر
const dailyValues = {
  protein: 50,
  carbs: 250,
  fat: 65,
  fiber: 25,
  sugar: 50,
  saturatedFat: 20,
};

// تحسب نسبة العنصر
const getMacroPercent = (grams, key) => {
  const percent = Math.round((grams / dailyValues[key]) * 100);
  return Math.min(percent, 100);
};

// بتاع صف عنصر واحد
const createMacroRow = (label, grams, colorClass, key) => {
  const percent = getMacroPercent(grams, key);
  return `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 rounded-full ${colorClass}"></div>
        <span class="text-gray-700">${label}</span>
      </div>
      <span class="font-bold text-gray-900">${grams}g</span>
    </div>
    <div class="w-full bg-gray-100 rounded-full h-2">
      <div class="${colorClass} h-2 rounded-full" style="width: ${percent}%"></div>
    </div>
  `;
};

// تعرض قسم القيمة الغذائية
const displayNutritionFacts = (nutritionData) => {
  const container = document.getElementById("nutrition-facts-container");
  const perServing = nutritionData.perServing;

  container.innerHTML = `
    <p class="text-sm text-gray-500 mb-4">Per serving</p>

    <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
      <p class="text-sm text-gray-600">Calories per serving</p>
      <p class="text-4xl font-bold text-emerald-600">${perServing.calories}</p>
      <p class="text-xs text-gray-500 mt-1">Total: ${nutritionData.totals.calories} cal</p>
    </div>

    <div class="space-y-4">
      ${createMacroRow("Protein", perServing.protein, "bg-emerald-500", "protein")}
      ${createMacroRow("Carbs", perServing.carbs, "bg-blue-500", "carbs")}
      ${createMacroRow("Fat", perServing.fat, "bg-purple-500", "fat")}
      ${createMacroRow("Fiber", perServing.fiber, "bg-orange-500", "fiber")}
      ${createMacroRow("Sugar", perServing.sugar, "bg-pink-500", "sugar")}
      ${createMacroRow("Saturated Fat", perServing.saturatedFat, "bg-red-500", "saturatedFat")}
    </div>

    <div class="mt-6 pt-6 border-t border-gray-100">
      <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
      <div class="flex items-center gap-6 text-sm">
        <span class="text-gray-600">Cholesterol <span class="font-bold text-gray-900">${perServing.cholesterol}mg</span></span>
        <span class="text-gray-600">Sodium <span class="font-bold text-gray-900">${perServing.sodium}mg</span></span>
      </div>
    </div>
  `;
};

// تعرض اليرت وفيها تقدر تختار الكميه اللي انت عايزها من الوجبه
const showLogMealModal = (meal, nutrition, onConfirm) => {
  let servings = 1;

  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/50 flex items-center justify-center p-4";
  overlay.style.zIndex = "9999";

  overlay.innerHTML = `
    <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
      <div class="flex items-center gap-4 mb-6">
        <img src="${meal.thumbnail}" alt="${meal.name}" class="w-16 h-16 rounded-xl object-cover" />
        <div>
          <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
          <p class="text-gray-500 text-sm">${meal.name}</p>
        </div>
      </div>

      <div class="mb-6">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
        <div class="flex items-center gap-3">
          <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
            <i class="fa-solid fa-minus text-gray-600"></i>
          </button>
          <input type="number" id="meal-servings" value="${servings}" min="0.5" max="10" step="0.5"
            class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2" />
          <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
            <i class="fa-solid fa-plus text-gray-600"></i>
          </button>
        </div>
      </div>

      <div class="bg-emerald-50 rounded-xl p-4 mb-6">
        <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div>
            <p class="text-lg font-bold text-emerald-600" id="modal-calories">${Math.round(nutrition.perServing.calories * servings)}</p>
            <p class="text-xs text-gray-500">Calories</p>
          </div>
          <div>
            <p class="text-lg font-bold text-blue-600" id="modal-protein">${Math.round(nutrition.perServing.protein * servings)}g</p>
            <p class="text-xs text-gray-500">Protein</p>
          </div>
          <div>
            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${Math.round(nutrition.perServing.carbs * servings)}g</p>
            <p class="text-xs text-gray-500">Carbs</p>
          </div>
          <div>
            <p class="text-lg font-bold text-purple-600" id="modal-fat">${Math.round(nutrition.perServing.fat * servings)}g</p>
            <p class="text-xs text-gray-500">Fat</p>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
          Cancel
        </button>
        <button id="confirm-log-meal" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
          <i class="fa-solid fa-clipboard-list mr-2"></i>Log Meal
        </button>
      </div>
    </div>
  `;

  const input = overlay.querySelector("#meal-servings");

  const updateEstimate = () => {
    input.value = servings;
    overlay.querySelector("#modal-calories").textContent = Math.round(
      nutrition.perServing.calories * servings,
    );
    overlay.querySelector("#modal-protein").textContent =
      Math.round(nutrition.perServing.protein * servings) + "g";
    overlay.querySelector("#modal-carbs").textContent =
      Math.round(nutrition.perServing.carbs * servings) + "g";
    overlay.querySelector("#modal-fat").textContent =
      Math.round(nutrition.perServing.fat * servings) + "g";
  };

  overlay.querySelector("#decrease-servings").addEventListener("click", () => {
    servings = Math.max(0.5, servings - 0.5);
    updateEstimate();
  });
  overlay.querySelector("#increase-servings").addEventListener("click", () => {
    servings = Math.min(10, servings + 0.5);
    updateEstimate();
  });
  input.addEventListener("change", () => {
    const value = parseFloat(input.value);
    servings = isNaN(value) ? 1 : Math.min(10, Math.max(0.5, value));
    updateEstimate();
  });

  overlay.querySelector("#cancel-log-meal").addEventListener("click", () => {
    overlay.remove();
  });
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });

  overlay.querySelector("#confirm-log-meal").addEventListener("click", () => {
    const totals = {
      calories: Math.round(nutrition.perServing.calories * servings),
      protein: Math.round(nutrition.perServing.protein * servings),
      carbs: Math.round(nutrition.perServing.carbs * servings),
      fat: Math.round(nutrition.perServing.fat * servings),
    };
    overlay.remove();
    onConfirm(servings, totals);
  });

  document.body.appendChild(overlay);
};

// لمن تختار الكميه اللي انت عايزها تظهر اليرت صح
const showMealLoggedModal = (mealName, servings, calories) => {
  const servingLabel = servings === 1 ? "1 serving" : `${servings} servings`;

  Swal.fire({
    icon: "success",
    title: "Meal Logged!",
    html: `
      <p style="color:#6b7280;">${mealName} (${servingLabel}) has been added to your daily log.</p>
      <p style="color:#059669;font-weight:700;font-size:18px;margin-top:8px;">+${calories} calories</p>
    `,
    showConfirmButton: false,
    timer: 2200,
    timerProgressBar: true,
  });
};

/*
--------------------------------------------------------------
Food Log
--------------------------------------------------------------
*/

// دي الحد اليومي من العناصر
const dailyGoals = {
  calories: 2000,
  protein: 50,
  carbs: 250,
  fat: 65,
};

// دي الالوان بتاع كل عنصر
const nutrientColors = {
  calories: "emerald",
  protein: "blue",
  carbs: "amber",
  fat: "purple",
};
// دي بتاع صف واحد فى قائمة العناصر المسجلة وجبة أو منتج
const createLoggedItemRow = (item) => {
  const typeLabel = item.type === "product" ? "Product" : "Recipe";
  const servingLabel = item.servings
    ? `${item.servings} serving(s)`
    : "1 serving";
  const timeLabel = new Date(item.loggedAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return `
    <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all" data-item-id="${item.id}">
      <div class="flex items-center gap-4">
        ${
          item.thumbnail
            ? `<img src="${item.thumbnail}" alt="${item.name}" class="w-14 h-14 rounded-xl object-cover" />`
            : `<div class="w-14 h-14 rounded-xl bg-gray-200 flex items-center justify-center">
                 <i class="fa-solid fa-utensils text-gray-500"></i>
               </div>`
        }
        <div>
          <p class="font-semibold text-gray-900">${item.name}</p>
          <p class="text-sm text-gray-500">
            ${servingLabel}
            <span class="mx-1">•</span>
            <span class="text-emerald-600">${typeLabel}</span>
          </p>
          <p class="text-xs text-gray-400 mt-1">${timeLabel}</p>
        </div>
      </div>
      <div class="flex items-center gap-4">
        <div class="text-right">
          <p class="text-lg font-bold text-emerald-600">${item.calories}</p>
          <p class="text-xs text-gray-500">kcal</p>
        </div>
        <div class="hidden md:flex gap-2 text-xs text-gray-500">
          <span class="px-2 py-1 bg-blue-50 rounded">${item.protein}g P</span>
          <span class="px-2 py-1 bg-amber-50 rounded">${item.carbs}g C</span>
          <span class="px-2 py-1 bg-purple-50 rounded">${item.fat}g F</span>
        </div>
        <button class="remove-logged-item text-gray-400 hover:text-red-500 transition-all p-2" data-item-id="${item.id}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `;
};

// دي لمن تتم هدفك تصير اللون احمر
const updateProgressBar = (key, value, goal) => {
  const percent = Math.round((value / goal) * 100);
  const barWidth = Math.min(percent, 100);
  const isOver = percent >= 100;
  const color = isOver ? "red" : nutrientColors[key];
  const valueLabel = key === "calories" ? `${value} kcal` : `${value} g`;

  const percentEl = document.getElementById(`${key}-percent`);
  const barEl = document.getElementById(`${key}-progress-bar`);
  const valueEl = document.getElementById(`${key}-value`);

  percentEl.textContent = `${percent}%`;
  percentEl.className = `text-xs text-${color}-600`;

  barEl.style.width = `${barWidth}%`;
  barEl.className = `h-2.5 rounded-full bg-${color}-500`;

  valueEl.textContent = valueLabel;
  valueEl.className = `font-bold text-${color}-600`;
};

// دي تعرض بيانات ومؤشرات اليوم الحالي فى صفحة السعرات، البروتين، الكارب، الدهون، وقائمة العناصر
const displayFoodLogPage = (foodLogItems) => {
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  document.getElementById("foodlog-date").textContent = todayLabel;

  const todayItems = foodLogItems.filter(
    (item) =>
      new Date(item.loggedAt).toDateString() === new Date().toDateString(),
  );

  const totals = todayItems.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fat: acc.fat + item.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  updateProgressBar("calories", totals.calories, dailyGoals.calories);
  updateProgressBar("protein", totals.protein, dailyGoals.protein);
  updateProgressBar("carbs", totals.carbs, dailyGoals.carbs);
  updateProgressBar("fat", totals.fat, dailyGoals.fat);

  document.getElementById("logged-items-count").textContent =
    `Logged Items (${todayItems.length})`;

  const clearBtn = document.getElementById("clear-foodlog");
  clearBtn.style.display = todayItems.length > 0 ? "" : "none";

  const listContainer = document.getElementById("logged-items-list");
  if (todayItems.length === 0) {
    listContainer.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">Add meals from the Meals page or scan products</p>
      </div>
    `;
  } else {
    listContainer.innerHTML = todayItems
      .slice()
      .reverse()
      .map(createLoggedItemRow)
      .join("");
  }
};

// بتبني بيانات اخر 7 ايام
const buildWeeklyData = (foodLogItems) => {
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const day = new Date();
    day.setDate(day.getDate() - i);
    const dayString = day.toDateString();

    const dayItems = foodLogItems.filter(
      (item) => new Date(item.loggedAt).toDateString() === dayString,
    );
    const calories = dayItems.reduce((sum, item) => sum + item.calories, 0);

    days.push({
      label: day.toLocaleDateString("en-US", { weekday: "short" }),
      date: day.getDate(),
      calories,
      itemsCount: dayItems.length,
      isToday: i === 0,
    });
  }

  return days;
};

// بتعمل كرت اليوم
const createWeeklyDayCard = (day) => {
  return `
    <div class="text-center ${day.isToday ? "bg-indigo-100 rounded-xl" : ""}">
      <p class="text-xs text-gray-500 mb-1">${day.label}</p>
      <p class="text-sm font-medium text-gray-900">${day.date}</p>
      <div class="mt-2 ${day.calories > 0 ? "text-emerald-600" : "text-gray-300"}">
        <p class="text-lg font-bold">${day.calories}</p>
        <p class="text-xs">kcal</p>
      </div>
      ${day.itemsCount > 0 ? `<p class="text-xs text-gray-400 mt-1">${day.itemsCount} items</p>` : ""}
    </div>
  `;
};

// بتعرض جدول الاسبوع
const displayWeeklyChart = (foodLogItems) => {
  const container = document.getElementById("weekly-chart");
  const days = buildWeeklyData(foodLogItems);
  container.className = "grid grid-cols-7 gap-2";
  container.innerHTML = days.map(createWeeklyDayCard).join("");
};

/*
--------------------------------------------------------------
Product Scanner
--------------------------------------------------------------
*/

// الوان تستخدم حسب الدرجة
const nutriScoreColors = {
  a: "bg-green-500",
  b: "bg-lime-500",
  c: "bg-yellow-500",
  d: "bg-orange-500",
  e: "bg-red-500",
  unknown: "bg-gray-400",
};

// الوان و بعض المعلومات نستخدمها داخل تفاصيل المنتج
const nutriScoreInfoMap = {
  a: { color: "#038141", label: "Excellent" },
  b: { color: "#85bb2f", label: "Good" },
  c: { color: "#fecb02", label: "Average" },
  d: { color: "#ee8100", label: "Poor" },
  e: { color: "#e63e11", label: "Bad" },
};

// ألوان وتسميات مجموعات
const novaInfoMap = {
  1: { color: "#4caf50", label: "Unprocessed" },
  2: { color: "#ffc107", label: "Processed culinary" },
  3: { color: "#ff9800", label: "Processed" },
  4: { color: "#e63e11", label: "Ultra-processed" },
};

// بتاع كرت المنتج الواحد
const createProductCard = (product) => {
  const grade = (product.nutritionGrade || "unknown").toLowerCase();
  const badgeColor = nutriScoreColors[grade] || nutriScoreColors.unknown;
  const placeholderImg =
    "https://placehold.co/300x300/f3f4f6/9ca3af?text=No+Image";

  return `
    <div
      class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
      data-barcode="${product.barcode}"
    >
      <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
          src="${product.image || placeholderImg}"
          alt="${product.name}"
          loading="lazy"
        />
        ${
          grade !== "unknown"
            ? `<div class="absolute top-2 left-2 ${badgeColor} text-white text-xs font-bold px-2 py-1 rounded uppercase">Nutri-Score ${grade}</div>`
            : ""
        }
      </div>

      <div class="p-4">
        <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
          ${product.brand || ""}
        </p>
        <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          ${product.name}
        </h3>
        <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span><i class="fa-solid fa-fire mr-1"></i>${Math.round(product.nutrients.calories)} kcal/100g</span>
        </div>

        <div class="grid grid-cols-4 gap-1 text-center">
          <div class="bg-emerald-50 rounded p-1.5">
            <p class="text-xs font-bold text-emerald-700">${Math.round(product.nutrients.protein)}g</p>
            <p class="text-[10px] text-gray-500">Protein</p>
          </div>
          <div class="bg-blue-50 rounded p-1.5">
            <p class="text-xs font-bold text-blue-700">${Math.round(product.nutrients.carbs)}g</p>
            <p class="text-[10px] text-gray-500">Carbs</p>
          </div>
          <div class="bg-purple-50 rounded p-1.5">
            <p class="text-xs font-bold text-purple-700">${Math.round(product.nutrients.fat)}g</p>
            <p class="text-[10px] text-gray-500">Fat</p>
          </div>
          <div class="bg-orange-50 rounded p-1.5">
            <p class="text-xs font-bold text-orange-700">${Math.round(product.nutrients.sugar)}g</p>
            <p class="text-[10px] text-gray-500">Sugar</p>
          </div>
        </div>
      </div>
    </div>
  `;
};

// تعرض كل المنتجات
const displayProducts = (products) => {
  const container = document.getElementById("products-grid");
  const emptyState = document.getElementById("products-empty");
  const countText = document.getElementById("products-count");

  if (!products || products.length === 0) {
    container.innerHTML = "";
    container.style.display = "none";
    emptyState.style.display = "";
    countText.textContent = "No products found";
    return;
  }

  emptyState.style.display = "none";
  container.style.display = "";
  container.innerHTML = products.map(createProductCard).join("");
  countText.textContent = `Showing ${products.length} products`;
};

// البارات الي في تفاصيل المنتج
const createProductMacroBar = (label, value, colorClass) => {
  const textColorClass = colorClass.replace("bg-", "text-");
  const percent = Math.min(Math.round(value), 100);
  return `
    <div class="text-center">
      <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div class="${colorClass} h-2 rounded-full" style="width: ${percent}%"></div>
      </div>
      <p class="text-lg font-bold ${textColorClass}">${value.toFixed(1)}g</p>
      <p class="text-xs text-gray-500">${label}</p>
    </div>
  `;
};

// تعرض تفاصيل المنتج
const showProductDetailModal = (product, onLog) => {
  const grade = (product.nutritionGrade || "").toLowerCase();
  const gradeInfo = nutriScoreInfoMap[grade];
  const novaInfo = novaInfoMap[product.novaGroup];
  const placeholderImg =
    "https://placehold.co/300x300/f3f4f6/9ca3af?text=No+Image";
  const nutrients = product.nutrients;
  const saltGrams = (nutrients.sodium * 2.5).toFixed(2);

  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/50 flex items-center justify-center p-4";
  overlay.style.zIndex = "9999";

  overlay.innerHTML = `
    <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-start gap-6 mb-6">
          <div class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
            <img src="${product.image || placeholderImg}" alt="${product.name}" class="w-full h-full object-contain" />
          </div>
          <div class="flex-1">
            <p class="text-sm text-emerald-600 font-semibold mb-1">${product.brand || ""}</p>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${product.name}</h2>
            <div class="flex items-center gap-3">
              ${
                gradeInfo
                  ? `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${gradeInfo.color}20">
                       <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold" style="background-color: ${gradeInfo.color}">${grade.toUpperCase()}</span>
                       <div>
                         <p class="text-xs font-bold" style="color: ${gradeInfo.color}">Nutri-Score</p>
                         <p class="text-[10px] text-gray-600">${gradeInfo.label}</p>
                       </div>
                     </div>`
                  : ""
              }
              ${
                novaInfo
                  ? `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${novaInfo.color}20">
                       <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style="background-color: ${novaInfo.color}">${product.novaGroup}</span>
                       <div>
                         <p class="text-xs font-bold" style="color: ${novaInfo.color}">NOVA</p>
                         <p class="text-[10px] text-gray-600">${novaInfo.label}</p>
                       </div>
                     </div>`
                  : ""
              }
            </div>
          </div>
          <button class="close-product-modal text-gray-400 hover:text-gray-600">
            <i class="fa-solid fa-xmark text-2xl"></i>
          </button>
        </div>

        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
          <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-chart-pie text-emerald-600"></i>
            Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
          </h3>
          <div class="text-center mb-4 pb-4 border-b border-emerald-200">
            <p class="text-4xl font-bold text-gray-900">${Math.round(nutrients.calories)}</p>
            <p class="text-sm text-gray-500">Calories</p>
          </div>
          <div class="grid grid-cols-4 gap-4">
            ${createProductMacroBar("Protein", nutrients.protein, "bg-emerald-500")}
            ${createProductMacroBar("Carbs", nutrients.carbs, "bg-blue-500")}
            ${createProductMacroBar("Fat", nutrients.fat, "bg-purple-500")}
            ${createProductMacroBar("Sugar", nutrients.sugar, "bg-orange-500")}
          </div>
          <div class="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-emerald-200">
            <div class="text-center">
              <p class="text-sm font-semibold text-gray-900">${nutrients.fiber.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Fiber</p>
            </div>
            <div class="text-center">
              <p class="text-sm font-semibold text-gray-900">${saltGrams}g</p>
              <p class="text-xs text-gray-500">Salt</p>
            </div>
          </div>
        </div>

        <div class="flex gap-3">
          <button class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all">
            <i class="fa-solid fa-plus mr-2"></i>Log This Food
          </button>
          <button class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
            Close
          </button>
        </div>
      </div>
    </div>
  `;

  overlay
    .querySelectorAll(".close-product-modal")
    .forEach((btn) => btn.addEventListener("click", () => overlay.remove()));
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });
  overlay.querySelector(".add-product-to-log").addEventListener("click", () => {
    overlay.remove();
    onLog(product);
  });

  document.body.appendChild(overlay);
};

export {
  createLoadingSpinner,
  createEmptyState,
  displayCategories,
  displayAreaFilters,
  displayMeals,
  displayMealDetails,
  displayNutritionFacts,
  showLogMealModal,
  showMealLoggedModal,
  displayFoodLogPage,
  displayWeeklyChart,
  displayProducts,
  showProductDetailModal,
};
