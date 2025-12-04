import { Router } from 'express';
import { getTags, createTag } from '../controllers/tagController.js';
import { isAdmin } from '../middleware/auth.js';

const router = Router();

/**
 * @swagger
 * /tags:
 *   get:
 *     summary: Get all tags
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: List of all tags
 *   post:
 *     summary: Create new tag (Admin only)
 *     tags: [Tags]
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
 *         description: Tag created
 *       401:
 *         description: Unauthorized
 */
router.get('/', getTags);
router.post('/', isAdmin, createTag);

export default router;