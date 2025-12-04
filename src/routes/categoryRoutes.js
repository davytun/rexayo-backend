import { Router } from 'express';
import { getCategories, getCategoryPosts, createCategory } from '../controllers/categoryController.js';
import { isAdmin } from '../middleware/auth.js';

const router = Router();

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories with post counts
 *   post:
 *     summary: Create new category (Admin only)
 *     tags: [Categories]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Category created
 *       401:
 *         description: Unauthorized
 */
router.get('/', getCategories);
router.post('/', isAdmin, createCategory);

/**
 * @swagger
 * /api/categories/{slug}/posts:
 *   get:
 *     summary: Get posts by category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Category slug
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: Posts in category with pagination
 *       404:
 *         description: Category not found
 */
router.get('/:slug/posts', getCategoryPosts);

export default router;