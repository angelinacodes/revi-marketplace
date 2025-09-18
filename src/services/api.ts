import { ProductsResponse, ApiError } from "../types/product";

const BASE_URL = "https://dummyjson.com";

// Shared error handling function
const handleApiError = (error: unknown): never => {
  const apiError: ApiError = {
    message:
      error instanceof Error ? error.message : "An unknown error occurred",
    status:
      error instanceof Error && "status" in error
        ? (error as any).status
        : undefined,
  };
  throw apiError;
};

// Generic fetch function with error handling
const fetchApi = async <T>(url: string): Promise<T> => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    return handleApiError(error);
  }
};

// API functions
export const getProducts = async (
  limit: number = 20,
  skip: number = 0
): Promise<ProductsResponse> => {
  const url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
  return fetchApi<ProductsResponse>(url);
};

export const searchProducts = async (
  query: string,
  limit: number = 20,
  skip: number = 0
): Promise<ProductsResponse> => {
  const url = `${BASE_URL}/products/search?q=${encodeURIComponent(
    query
  )}&limit=${limit}&skip=${skip}`;
  return fetchApi<ProductsResponse>(url);
};

export const getCategories = async (): Promise<string[]> => {
  const url = `${BASE_URL}/products/categories`;
  const categoriesResponse = await fetchApi<any[]>(url);

  // Extract slug values from the category objects
  return categoriesResponse
    .map((category) => category.slug)
    .filter(
      (slug): slug is string =>
        typeof slug === "string" && slug.trim().length > 0
    );
};

export const getProductsByCategory = async (
  category: string,
  limit: number = 20,
  skip: number = 0
): Promise<ProductsResponse> => {
  const url = `${BASE_URL}/products/category/${encodeURIComponent(
    category
  )}?limit=${limit}&skip=${skip}`;
  return fetchApi<ProductsResponse>(url);
};
