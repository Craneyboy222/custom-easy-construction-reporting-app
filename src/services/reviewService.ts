import { Database } from '../database';
import { Logger } from '../logger';

class ReviewService {
  private db: Database;
  private logger: Logger;

  constructor(db: Database, logger: Logger) {
    this.db = db;
    this.logger = logger;
  }

  async getReviewsForProduct(productId: number) {
    try {
      const reviews = await this.db.query('SELECT * FROM Reviews WHERE product_id = $1', [productId]);
      return reviews.rows;
    } catch (error) {
      this.logger.error('Failed to retrieve reviews', error);
      throw new Error('Error retrieving reviews');
    }
  }

  async createReview(productId: number, userId: number, content: string, rating: number) {
    try {
      const result = await this.db.query(
        'INSERT INTO Reviews (product_id, user_id, content, rating) VALUES ($1, $2, $3, $4) RETURNING *',
        [productId, userId, content, rating]
      );
      return result.rows[0];
    } catch (error) {
      this.logger.error('Failed to create review', error);
      throw new Error('Error creating review');
    }
  }
}

export { ReviewService };