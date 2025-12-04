import { Router } from 'express';
import { getPosts, getPostBySlug, createPost } from '../controllers/postController.js';
import { isAdmin } from '../middleware/auth.js';

const router = Router();

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Get published posts
 *     tags: [Posts]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: List of posts with pagination
 *   post:
 *     summary: Create new post (Admin only)
 *     tags: [Posts]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               published:
 *                 type: boolean
 *               categoryId:
 *                 type: string
 *               tagIds:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Post created
 *       401:
 *         description: Unauthorized
 */
router.get('/', getPosts);
router.post('/', isAdmin, createPost);

/**
 * @swagger
 * /api/posts/{slug}:
 *   get:
 *     summary: Get post by slug
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: Post slug
 *     responses:
 *       200:
 *         description: Post details
 *       404:
 *         description: Post not found
 */
router.get('/:slug', getPostBySlug);

export default router;