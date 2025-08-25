import { Review } from '../models/Review';
import { logger } from '../utils/logger';

export class ReviewService {
  public async getReviewsByProductId(productId: string): Promise<Review[]> {
    try {
      const reviews = await Review.findAll({ where: { productId } });
      return reviews;
    } catch (error) {
      logger.error('Error fetching reviews for product ID:', error);
      throw new Error('Error fetching reviews.');
    }
  }

  public async createReview(reviewData: Partial<Review>): Promise<Review> {
    try {
      const review = await Review.create(reviewData);
      return review;
    } catch (error) {
      logger.error('Error creating review:', error);
      throw new Error('Error creating review.');
    }
  }

  public async updateReview(reviewId: string, reviewData: Partial<Review>): Promise<Review | null> {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) throw new Error('Review not found.');
      await review.update(reviewData);
      return review;
    } catch (error) {
      logger.error('Error updating review:', error);
      throw new Error('Error updating review.');
    }
  }

  public async deleteReview(reviewId: string): Promise<void> {
    try {
      const review = await Review.findByPk(reviewId);
      if (!review) throw new Error('Review not found.');
      await review.destroy();
    } catch (error) {
      logger.error('Error deleting review:', error);
      throw new Error('Error deleting review.');
    }
  }
}