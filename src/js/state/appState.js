// مفتاح التخزين اللي نستخدمه في قسم الفود لوج
const foodLogStorageKey = "nutriplan_foodlog";

// بتتخزن كل بيانات
const state = {

  // الصفحة اللي المستخدم واقف فيها دلوقتي
  currentPage: "meals",

  // بيانات صفحة الهوم
  categories: [],
  areas: [],
  meals: [],
  filters: {
    query: "",
    category: "",
    area: "",
  },

  // شكل الشبكه ولا القائمة
  viewMode: "grid",

  //بيانات الوجبة المفتوحة حاليًا فى صفحة تفاصيل الوجبه
  currentMeal: null,
  currentNutrition: null,

  // بيانات صفحة البرودكت سكانير
  products: [],
  productFilters: {
    query: "",
    grade: "",
    category: "",
  },

  // عناصر الفود لوج
  foodLog: [],
};

/*
--------------------------------------------------------------
Current Page
--------------------------------------------------------------
*/
// دي بتتبع انهي صفحة المستخدم واقف فيها
const getCurrentPage = () => state.currentPage;
const setCurrentPage = (page) => {
  state.currentPage = page;
};

/*
--------------------------------------------------------------
Categories & Areas
--------------------------------------------------------------
*/

// بيانات فئات و مناطق الوجبات
const getCategories = () => state.categories;
const setCategories = (categories) => {
  state.categories = categories;
};

const getAreas = () => state.areas;
const setAreas = (areas) => {
  state.areas = areas;
};

/*
--------------------------------------------------------------
Meals
--------------------------------------------------------------
*/

// قائمة الوجبات المعروضة دلوقتي والفلاتر النشطة وشكل العرض الحالي

const getMeals = () => state.meals;
const setMeals = (meals) => {
  state.meals = meals;
};

const getFilters = () => state.filters;

// بتحدث جزء من الفلاتر بس وتسيب الباقي زي ما هو
const setFilters = (newFilters) => {
  state.filters = { ...state.filters, ...newFilters };
};

const getViewMode = () => state.viewMode;
const setViewMode = (mode) => {
  state.viewMode = mode;
};

/*
--------------------------------------------------------------
Current Meal
--------------------------------------------------------------
*/

// بيانات الوجبة والقيمة الغذائية المفتوحة حاليًا فى صفحة التفاصيل 
const getCurrentMeal = () => state.currentMeal;
const setCurrentMeal = (meal) => {
  state.currentMeal = meal;
};

const getCurrentNutrition = () => state.currentNutrition;
const setCurrentNutrition = (nutrition) => {
  state.currentNutrition = nutrition;
};

/*
--------------------------------------------------------------
Products
--------------------------------------------------------------
*/

// قائمة المنتجات المعروضعه و فلاترها
const getProducts = () => state.products;
const setProducts = (products) => {
  state.products = products;
};

const getProductFilters = () => state.productFilters;
const setProductFilters = (newFilters) => {
  state.productFilters = { ...state.productFilters, ...newFilters };
};

/*
--------------------------------------------------------------
Food Log
--------------------------------------------------------------
*/

// بتحمّل الـفود لوج من لوكال ستوريج
// ننادي عليه مره وحده اول ما الموقع يفتح
const loadFoodLogFromStorage = () => {
  try {
    const stored = localStorage.getItem(foodLogStorageKey);
    state.foodLog = stored ? JSON.parse(stored) : [];
    return state.foodLog;
  } catch (error) {
    console.log(error);
    state.foodLog = [];
    return state.foodLog;
  }
};

//بتحفظ الـسجبل الاكل في اللوكل ستوريج
const saveFoodLogToStorage = () => {
  localStorage.setItem(foodLogStorageKey, JSON.stringify(state.foodLog));
};

const getFoodLog = () => state.foodLog;

// تحفظه لمن ينضاف اعنصر جديد
const addFoodLogItem = (item) => {
  state.foodLog.push(item);
  saveFoodLogToStorage();
};

// بتمسح العنصر بالاي دي بتاعه
const removeFoodLogItem = (itemId) => {
  state.foodLog = state.foodLog.filter((item) => item.id !== itemId);
  saveFoodLogToStorage();
};

// بتمسح عناصر النهاردة بس
const clearFoodLog = () => {
  const today = new Date().toDateString();
  state.foodLog = state.foodLog.filter(
    (item) => new Date(item.loggedAt).toDateString() !== today,
  );
  saveFoodLogToStorage();
};

export {
  getCurrentPage,
  setCurrentPage,
  getCategories,
  setCategories,
  getAreas,
  setAreas,
  getMeals,
  setMeals,
  getFilters,
  setFilters,
  getViewMode,
  setViewMode,
  getCurrentMeal,
  setCurrentMeal,
  getCurrentNutrition,
  setCurrentNutrition,
  getProducts,
  setProducts,
  getProductFilters,
  setProductFilters,
  loadFoodLogFromStorage,
  saveFoodLogToStorage,
  getFoodLog,
  addFoodLogItem,
  removeFoodLogItem,
  clearFoodLog,
};