import { Category } from '../models/Category';
import { logger } from '../utils/logger';

export class CategoryService {
  public async getAllCategories(): Promise<Category[]> {
    try {
      const categories = await Category.findAll();
      return categories;
    } catch (error) {
      logger.error('Error fetching categories:', error);
      throw new Error('Error fetching categories.');
    }
  }

  public async createCategory(categoryData: Partial<Category>): Promise<Category> {
    try {
      const category = await Category.create(categoryData);
      return category;
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new Error('Error creating category.');
    }
  }

  public async updateCategory(categoryId: string, categoryData: Partial<Category>): Promise<Category | null> {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error('Category not found.');
      await category.update(categoryData);
      return category;
    } catch (error) {
      logger.error('Error updating category:', error);
      throw new Error('Error updating category.');
    }
  }

  public async deleteCategory(categoryId: string): Promise<void> {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error('Category not found.');
      await category.destroy();
    } catch (error) {
      logger.error('Error deleting category:', error);
      throw new Error('Error deleting category.');
    }
  }
}