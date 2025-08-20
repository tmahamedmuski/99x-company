import knex_db from "../../db/db-config.js";
import Product from "../models/product.js";

const createProduct = async (product) => {
  const { id, name, description, sku, price, stockQuantity, reorderLevel, category, supplierId, userId } = product;
  try {
    // TODO: Implement product creation
    // Hint: Handle supplierId properly to avoid SQL binding errors
    // Hint: Use raw SQL INSERT with RETURNING clause
    
    return null; // TODO: Return created product instance
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getProductsByUserId = async (userId) => {
  try {
    const result = await knex_db.raw(
      "SELECT * FROM product WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    return result.map((product) => new Product(
      product.id,
      product.name,
      product.description,
      product.sku,
      product.price,
      product.stock_quantity,
      product.reorder_level,
      product.category,
      product.is_active,
      product.supplier_id,
      product.user_id
    ));
  } catch (error) {
    console.error(error);
    return [];
  }
};

const getAllProducts = async () => {
  try {
    const result = await knex_db.raw(
      "SELECT * FROM product WHERE is_active = true ORDER BY created_at DESC"
    );

    return result.map((product) => new Product(
      product.id,
      product.name,
      product.description,
      product.sku,
      product.price,
      product.stock_quantity,
      product.reorder_level,
      product.category,
      product.is_active,
      product.supplier_id,
      product.user_id
    ));
  } catch (error) {
    console.error(error);
    return [];
  }
};

const getProductById = async (id) => {
  try {
    // TODO: Implement product retrieval by ID
    // Hint: Use SELECT query with WHERE clause on id column
    // Hint: Return Product instance if found, null otherwise
    
    return null; // TODO: Return product if found
  } catch (error) {
    console.error(error);
    return null;
  }
};

const getProductBySku = async (sku) => {
  try {
    // TODO: Implement SKU-based product retrieval
    // Hint: This is crucial for SKU uniqueness validation
    // Hint: Use SELECT query with WHERE clause on sku column
    
    return null; // TODO: Return product if found, null otherwise
  } catch (error) {
    console.error(error);
    return null;
  }
};

const updateProduct = async (id, updates) => {
  try {
    // TODO: Implement dynamic product update
    // Challenge: Build SET clause dynamically based on provided updates
    // Challenge: Handle undefined vs null values properly
    // Hint: Use array to build SET clauses and parameter values
    
    return null; // TODO: Return updated product instance
  } catch (error) {
    console.error(error);
    return null;
  }
};

const deleteProduct = async (id) => {
  try {
    const result = await knex_db.raw(
      "DELETE FROM product WHERE id = ? RETURNING *",
      [id]
    );

    if (result.length > 0) {
      const product = result[0];
      return new Product(
        product.id,
        product.name,
        product.description,
        product.sku,
        product.price,
        product.stock_quantity,
        product.reorder_level,
        product.category,
        product.is_active,
        product.supplier_id,
        product.user_id
      );
    }
    return null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

// Business logic: Get products that need reordering
const getProductsNeedingReorder = async (userId) => {
  try {
    // TODO: Implement reorder level detection
    // Challenge: Query products where stock_quantity <= reorder_level
    // Challenge: Only return active products
    // Advanced Challenge: Handle test isolation (filter by appropriate user context)
    // Advanced Challenge: Sort results by priority (lowest stock to reorder ratio first)
    
    // HINT: Use the following SQL pattern:
    // SELECT * FROM product 
    // WHERE user_id = ? AND stock_quantity <= reorder_level AND is_active = true
    // ORDER BY (stock_quantity * 1.0 / reorder_level) ASC
    
    return []; // TODO: Return array of products needing reorder
  } catch (error) {
    console.error(error);
    return [];
  }
};

export default {
  createProduct,
  getProductsByUserId,
  getAllProducts,
  getProductById,
  getProductBySku,
  updateProduct,
  deleteProduct,
  getProductsNeedingReorder,
}; 