import {
  getAllCategories,
  getAllAreas,
  searchMeals,
  filterMeals,
  getMealById,
  analyzeNutrition,
  searchProducts,
  getProductByBarcode,
  getProductsByCategory,
} from "./api/mealdb.js";

import {
  setCurrentPage,
  setCategories,
  getCategories,
  setAreas,
  getAreas,
  setMeals,
  getMeals,
  setFilters,
  getViewMode,
  setViewMode,
  setCurrentMeal,
  getCurrentMeal,
  getCurrentNutrition,
  setCurrentNutrition,
  addFoodLogItem,
  loadFoodLogFromStorage,
  getFoodLog,
  removeFoodLogItem,
  clearFoodLog,
  setProducts,
  getProducts,
  getProductFilters,
  setProductFilters,
} from "./state/appState.js";

import {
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
} from "./ui/components.js";

/*
--------------------------------------------------------------
عناصر الصفحة
--------------------------------------------------------------
*/
const loadingOverlay = document.getElementById("app-loading-overlay");
const navLinks = document.querySelectorAll(".nav-link");
const mealDetailsSection = document.getElementById("meal-details");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const headerMenuBtn = document.getElementById("header-menu-btn");
const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
const categoriesGrid = document.getElementById("categories-grid");
const cuisineFilters = document.getElementById("cuisine-filters");
const searchInput = document.getElementById("search-input");
const recipesGrid = document.getElementById("recipes-grid");
const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
const backToMealsBtn = document.getElementById("back-to-meals-btn");
const logMealBtn = document.getElementById("log-meal-btn");
const loggedItemsList = document.getElementById("logged-items-list");
const clearFoodLogBtn = document.getElementById("clear-foodlog");
const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const productsGrid = document.getElementById("products-grid");
const productCategoriesContainer = document.getElementById("product-categories");
const nutriScoreFilters = document.querySelectorAll(".nutri-score-filter");

// دي اللي بتخفي جميع الصفحات
const hideSecondaryPagesOnStart = () => {
  mealDetailsSection.style.display = "none";
  document.getElementById("products-section").style.display = "none";
  document.getElementById("foodlog-section").style.display = "none";
  productsGrid.style.display = "none";
};

hideSecondaryPagesOnStart();

/*
--------------------------------------------------------------
Sidebar Navigation
--------------------------------------------------------------
*/

// دا الكلام اللي يبقى في اعلى الصفخه
const pageInfo = {
  meals: {
    title: "Meals & Recipes",
    subtitle: "Discover delicious and nutritious recipes tailored for you",
  },
  products: {
    title: "Product Scanner",
    subtitle: "Search packaged products and track their nutrition",
  },
  foodlog: {
    title: "Food Log",
    subtitle: "Track and monitor your daily nutrition intake",
  },
};

// دي اللي بتحدد اي رابط هو اللي مفعل
const updateNavLinks = (page) => {
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === page;
    link.classList.toggle("bg-emerald-50", isActive);
    link.classList.toggle("text-emerald-700", isActive);
    link.classList.toggle("text-gray-600", !isActive);
    link.querySelector("span").classList.toggle("font-semibold", isActive);
    link.querySelector("span").classList.toggle("font-medium", !isActive);
  });
};

const mealsPageSections = [
  "search-filters-section",
  "meal-categories-section",
  "all-recipes-section",
];

//دي اللي بتتنقل بين الصفحات التلاتة
const navigateToPage = (page) => {
  mealsPageSections.forEach((id) => {
    document.getElementById(id).style.display = page === "meals" ? "" : "none";
  });
  mealDetailsSection.style.display = "none";
  document.getElementById("products-section").style.display =
    page === "products" ? "" : "none";
  document.getElementById("foodlog-section").style.display =
    page === "foodlog" ? "" : "none";

  pageTitle.textContent = pageInfo[page].title;
  pageSubtitle.textContent = pageInfo[page].subtitle;

  setCurrentPage(page);
  updateNavLinks(page);

  if (page === "foodlog") {
    displayFoodLogPage(getFoodLog());
    displayWeeklyChart(getFoodLog());
  }
};

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToPage(link.dataset.page);
  });
});

const openSidebar = () => {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("active");
};
const closeSidebar = () => {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
};

headerMenuBtn.addEventListener("click", openSidebar);
sidebarCloseBtn.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

// يقفل السايدبار تلقائيا لمن تختار صفحة على الموبايل
navLinks.forEach((link) => {
  link.addEventListener("click", () => closeSidebar());
});

/*
--------------------------------------------------------------
Home Page
--------------------------------------------------------------
*/
// تخفي شاشة التحميل
const hideLoadingOverlay = () => {
  loadingOverlay.style.display = "none";
};

// تجيب الفئات و المناطق و اول 25 وجبه و تعرضهم
const loadHomeData = async () => {
  try {
    const [categoriesPayload, areasPayload, mealsPayload] = await Promise.all([
      getAllCategories(),
      getAllAreas(),
      searchMeals("", 1, 25),
    ]);

    setCategories(categoriesPayload.results.slice(0, 12));
    setAreas(areasPayload.results.slice(0, 10));
    setMeals(mealsPayload.results);

    displayCategories(getCategories());
    displayAreaFilters(getAreas());
    displayMeals(getMeals(), getViewMode());
  } catch (error) {
    console.log(error);
  } finally {
    hideLoadingOverlay();
  }
};

// لمن نضغط على كرت الفئات تفلترهم و تعرضهم
const handleCategoryClick = async (category) => {
  try {
    setFilters({ category, area: "" });
    const payload = await filterMeals({ category });
    setMeals(payload.results);
    displayMeals(getMeals(), getViewMode());
    displayAreaFilters(getAreas(), "");
  } catch (error) {
    console.log(error);
  }
};

categoriesGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".category-card");
  if (!card) return;
  handleCategoryClick(card.dataset.category);
});

// لمن نضغط على زرار المناطق تفلتر الوجبات حسب المنطقه و تعرضهم
const handleAreaClick = async (area) => {
  try {
    setFilters({ area, category: "" });
    const payload = area
      ? await filterMeals({ area })
      : await searchMeals("", 1, 25);
    setMeals(payload.results);
    displayMeals(getMeals(), getViewMode());
    displayAreaFilters(getAreas(), area);
  } catch (error) {
    console.log(error);
  }
};

cuisineFilters.addEventListener("click", (event) => {
  const button = event.target.closest(".area-filter-btn");
  if (!button) return;
  handleAreaClick(button.dataset.area);
});

let searchTimeout;

// لما المستخدم يكتب في خانة البحث نعمل ديبونس قبل ما نبعت ريكويست
searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim();

  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(async () => {
    try {
      setFilters({ query, category: "", area: "" });
      const payload = await searchMeals(query, 1, 25);
      setMeals(payload.results);
      displayMeals(getMeals(), getViewMode());
      displayAreaFilters(getAreas(), "");
    } catch (error) {
      console.log(error);
    }
  }, 400);
});

// تحدد اي زرار هو اللي مفع القائمة ولا الشيه و تعرض على حسبهم
const updateViewToggleButtons = (mode) => {
  gridViewBtn.classList.toggle("bg-white", mode === "grid");
  gridViewBtn.classList.toggle("shadow-sm", mode === "grid");
  gridViewBtn
    .querySelector("i")
    .classList.toggle("text-gray-700", mode === "grid");
  gridViewBtn
    .querySelector("i")
    .classList.toggle("text-gray-500", mode !== "grid");

  listViewBtn.classList.toggle("bg-white", mode === "list");
  listViewBtn.classList.toggle("shadow-sm", mode === "list");
  listViewBtn
    .querySelector("i")
    .classList.toggle("text-gray-700", mode === "list");
  listViewBtn
    .querySelector("i")
    .classList.toggle("text-gray-500", mode !== "list");
};

gridViewBtn.addEventListener("click", () => {
  setViewMode("grid");
  updateViewToggleButtons("grid");
  displayMeals(getMeals(), getViewMode());
});

listViewBtn.addEventListener("click", () => {
  setViewMode("list");
  updateViewToggleButtons("list");
  displayMeals(getMeals(), getViewMode());
});

/*
--------------------------------------------------------------
Meal Details Page
--------------------------------------------------------------
*/

// تخفي صفحة الوجبات وتظهر صفحة التفاصيل
const showMealDetailsPage = () => {
  mealsPageSections.forEach((id) => {
    document.getElementById(id).style.display = "none";
  });
  mealDetailsSection.style.display = "";
  pageTitle.textContent = "Recipe Details";
  pageSubtitle.textContent = "View full recipe information and nutrition facts";
};

// تظهر صفحة الوجبات وتخفي صفحة التفاصيل
const showMealsPage = () => {
  mealsPageSections.forEach((id) => {
    document.getElementById(id).style.display = "";
  });
  mealDetailsSection.style.display = "none";
  pageTitle.textContent = "Meals & Recipes";
  pageSubtitle.textContent =
    "Discover delicious and nutritious recipes tailored for you";
};

// جيب نتيجة القيمة الغذائية للوجبة وتعرضها
const loadNutritionFacts = async (meal) => {
  try {
    const ingredientsList = meal.ingredients.map(
      (item) => `${item.measure} ${item.ingredient}`,
    );
    const nutrition = await analyzeNutrition(meal.name, ingredientsList);
    setCurrentNutrition(nutrition.data);
    displayNutritionFacts(nutrition.data);
    document.getElementById("hero-servings").textContent =
      `${nutrition.data.servings} servings`;
    document.getElementById("hero-calories").textContent =
      `${nutrition.data.perServing.calories} cal/serving`;
  } catch (error) {
    console.log(error);
  }
};

// تبدل شكل زر تسجيل الوجبه من الوضع العادي الى وضع التحميل
const setLogButtonLoading = (isLoading) => {
  if (isLoading) {
    logMealBtn.disabled = true;
    logMealBtn.classList.remove("bg-blue-600", "hover:bg-blue-700");
    logMealBtn.classList.add(
      "bg-gray-200",
      "text-gray-500",
      "cursor-not-allowed",
    );
    logMealBtn.innerHTML = `
      <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500"></div>
      <span>Calculating...</span>
    `;
  } else {
    logMealBtn.disabled = false;
    logMealBtn.classList.remove(
      "bg-gray-200",
      "text-gray-500",
      "cursor-not-allowed",
    );
    logMealBtn.classList.add("bg-blue-600", "hover:bg-blue-700");
    logMealBtn.innerHTML = `
      <i class="fa-solid fa-clipboard-list"></i>
      <span>Log This Meal</span>
    `;
  }
};

// تفتح صفحة تفاصيل وجبه معينه على حسب االاي دي بتعها
const openMealDetails = async (mealId) => {
  try {
    showMealDetailsPage();
    setCurrentPage("meal-details");
    const payload = await getMealById(mealId);
    const meal = payload.result;
    setCurrentMeal(meal);
    displayMealDetails(meal);
    setLogButtonLoading(true);
    await loadNutritionFacts(meal);
    setLogButtonLoading(false);
  } catch (error) {
    console.log(error);
  }
};

recipesGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".recipe-card");
  if (!card) return;
  openMealDetails(card.dataset.mealId);
});

backToMealsBtn.addEventListener("click", () => {
  showMealsPage();
  setCurrentPage("meals");
});

// دي اللي بتعرض نافذة اختيار الكميه لمن تدوس على زر تسجيل الوجبه
const handleLogMeal = () => {
  const meal = getCurrentMeal();
  const nutrition = getCurrentNutrition();
  if (!meal || !nutrition) return;

  showLogMealModal(meal, nutrition, (servings, totals) => {
    const foodLogItem = {
      id: `meal-${meal.id}-${Date.now()}`,
      type: "meal",
      name: meal.name,
      thumbnail: meal.thumbnail,
      servings,
      calories: totals.calories,
      protein: totals.protein,
      carbs: totals.carbs,
      fat: totals.fat,
      loggedAt: new Date().toISOString(),
    };

    addFoodLogItem(foodLogItem);
    showMealLoggedModal(meal.name, servings, totals.calories);
  });
};

logMealBtn.addEventListener("click", handleLogMeal);

/*
--------------------------------------------------------------
Food Log Page Interactions
--------------------------------------------------------------
*/
// دي ازرار الحذف و حذف الكل
loggedItemsList.addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".remove-logged-item");
  if (!removeBtn) return;

  removeFoodLogItem(removeBtn.dataset.itemId);
  displayFoodLogPage(getFoodLog());
  displayWeeklyChart(getFoodLog());
});

clearFoodLogBtn.addEventListener("click", () => {
  Swal.fire({
    icon: "warning",
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    showCancelButton: true,
    confirmButtonText: "Yes, clear it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
  }).then((result) => {
    if (result.isConfirmed) {
      clearFoodLog();
      displayFoodLogPage(getFoodLog());
      displayWeeklyChart(getFoodLog());
      Swal.fire({
        icon: "success",
        title: "Cleared!",
        text: "Your food log has been cleared.",
        showConfirmButton: false,
        timer: 1800,
      });
    }
  });
});

// بينقلك للصفحه اللي انت عايزها حسب الزر
document.querySelectorAll(".quick-log-btn").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    if (index === 0) navigateToPage("meals");
    if (index === 1) navigateToPage("products");
  });
});

/*
--------------------------------------------------------------
Product Scanner
--------------------------------------------------------------
*/

// تبحث عن منتجات بالاسم وتعرضهم
const handleProductSearch = async () => {
  const query = productSearchInput.value.trim();
  if (!query) return;

  try {
    const payload = await searchProducts(query);
    displayProducts(payload.results);
    setProducts(payload.results);
  } catch (error) {
    console.log(error);
  }
};

searchProductBtn.addEventListener("click", handleProductSearch);

productSearchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleProductSearch();
});

// تبحث عن منتج واحد بالباركود و تعرضه
const handleBarcodeLookup = async () => {
  const barcode = barcodeInput.value.trim();
  if (!barcode) return;

  try {
    const payload = await getProductByBarcode(barcode);
    const product = payload.result;
    displayProducts(product ? [product] : []);
    setProducts(product ? [product] : []);
  } catch (error) {
    console.log(error);
  }
};

lookupBarcodeBtn.addEventListener("click", handleBarcodeLookup);

barcodeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleBarcodeLookup();
});

// تبني عنصر الفود لوج من منتج، وتضيفه وتعرض رسالة تأكيد
const handleLogProduct = (product) => {
  const foodLogItem = {
    id: `product-${product.barcode}-${Date.now()}`,
    type: "product",
    name: product.name,
    thumbnail: product.image,
    calories: Math.round(product.nutrients.calories),
    protein: Math.round(product.nutrients.protein),
    carbs: Math.round(product.nutrients.carbs),
    fat: Math.round(product.nutrients.fat),
    loggedAt: new Date().toISOString(),
  };

  addFoodLogItem(foodLogItem);

  Swal.fire({
    icon: "success",
    title: "Logged!",
    text: `${product.name} has been added to your daily log.`,
    showConfirmButton: false,
    timer: 1800,
  });
};

productsGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (!card) return;

  const product = getProducts().find((p) => p.barcode === card.dataset.barcode);
  if (!product) return;

  showProductDetailModal(product, handleLogProduct);
});

const nutriScoreDefaultClasses = {
  "": "bg-emerald-600 text-white",
  a: "bg-green-100 text-green-700 hover:bg-green-200",
  b: "bg-lime-100 text-lime-700 hover:bg-lime-200",
  c: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
  d: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  e: "bg-red-100 text-red-700 hover:bg-red-200",
};
const nutriScoreActiveClasses = {
  "": "bg-emerald-600 text-white",
  a: "bg-green-500 text-white",
  b: "bg-lime-500 text-white",
  c: "bg-yellow-500 text-white",
  d: "bg-orange-500 text-white",
  e: "bg-red-500 text-white",
};

// دي بتبدل اشكال ازرار الفلاتر و تحدد أنهي واحد مفعله
const updateNutriScoreButtons = (activeGrade) => {
  const base =
    "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all";
  nutriScoreFilters.forEach((btn) => {
    const grade = btn.dataset.grade;
    const classes =
      grade === activeGrade
        ? nutriScoreActiveClasses[grade]
        : nutriScoreDefaultClasses[grade];
    btn.className = `${base} ${classes}`;
  });
};

// دي بتطبق الفلتر على المنتجات المعروضه
const applyNutriScoreFilter = (products, grade) => {
  if (!grade) return products;
  return products.filter(
    (product) => (product.nutritionGrade || "").toLowerCase() === grade,
  );
};

nutriScoreFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const grade = btn.dataset.grade;
    setProductFilters({ grade });
    updateNutriScoreButtons(grade);
    const filtered = applyNutriScoreFilter(getProducts(), grade);
    displayProducts(filtered);
  });
});

// لما تدوس على أي زرار فئة بتجيب كل منتجات الفئة دي
const handleProductCategoryClick = async (category) => {
  try {
    const payload = await getProductsByCategory(category);
    setProducts(payload.results);
    setProductFilters({ grade: "" });
    updateNutriScoreButtons("");
    displayProducts(payload.results);
  } catch (error) {
    console.log(error);
  }
};

productCategoriesContainer.addEventListener("click", (event) => {
  const btn = event.target.closest(".product-category-btn");
  if (!btn) return;
  handleProductCategoryClick(btn.dataset.category);
});

/*
--------------------------------------------------------------
نشغل الموقع
--------------------------------------------------------------
*/

loadFoodLogFromStorage();
loadHomeData();
