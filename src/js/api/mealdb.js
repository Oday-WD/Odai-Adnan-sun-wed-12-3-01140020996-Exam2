const baseUrl = "https://nutriplan-api.vercel.app/api";
const USDA_API_KEY = "44jZqCTpD4yRanvDUZNeBC9CPGbGCZr3kgQg0hpb";

/*
--------------------------------------------------------------
Meals
--------------------------------------------------------------
*/

// تجيب كل فئات الوجبات
const getAllCategories = async () => {
  try {
    const response = await fetch(`${baseUrl}/meals/categories`);
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تجيب كل الدول
const getAllAreas = async () => {
  try {
    const response = await fetch(`${baseUrl}/meals/areas`);
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تبحث عن وجبات بالاسم
const searchMeals = async (query = "", page = 1, limit = 25) => {
  try {
    const response = await fetch(
      `${baseUrl}/meals/search?q=${query}&page=${page}&limit=${limit}`,
    );
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تفلتر الوجبات
const filterMeals = async (filters = {}, page = 1, limit = 25) => {
  try {
    const params = new URLSearchParams({ ...filters, page, limit });
    const response = await fetch(`${baseUrl}/meals/filter?${params}`);
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تجيب تفاصيل الوجبه الوحده
const getMealById = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/meals/${id}`);
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

/*
--------------------------------------------------------------
Nutrition
--------------------------------------------------------------
*/

// تحلل القيمة الغذائية لوصفة معينة (بروتين، كربوهيدرات، دهون، سعرات)
const analyzeNutrition = async (recipeName, ingredients) => {
  try {
    const response = await fetch(`${baseUrl}/nutrition/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": USDA_API_KEY,
      },
      body: JSON.stringify({ recipeName, ingredients }),
    });
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

/*
--------------------------------------------------------------
Products
--------------------------------------------------------------
*/

// تبحث عن منتجات بالاسم
const searchProducts = async (query = "", page = 1, limit = 24) => {
  try {
    const response = await fetch(
      `${baseUrl}/products/search?q=${query}&page=${page}&limit=${limit}`,
    );
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تجيب منتج واحد بالباركود
const getProductByBarcode = async (barcode) => {
  try {
    const response = await fetch(`${baseUrl}/products/barcode/${barcode}`);
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

// تجيب منتجات على حسب الفئة
const getProductsByCategory = async (category, page = 1, limit = 24) => {
  try {
    const response = await fetch(
      `${baseUrl}/products/category/${category}?page=${page}&limit=${limit}`,
    );
    if (!response.ok) {
      throw new Error("Error", response.status);
    }
    const payload = await response.json();
    console.log(payload);
    return payload;
  } catch (error) {
    console.log(error);
  }
};

export {
  getAllCategories,
  getAllAreas,
  searchMeals,
  filterMeals,
  getMealById,
  analyzeNutrition,
  searchProducts,
  getProductByBarcode,
  getProductsByCategory,
};
