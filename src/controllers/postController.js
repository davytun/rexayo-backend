import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: { author: { select: { name: true } }, category: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    });
    
    const total = await prisma.post.count({ where: { published: true } });
    
    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPostBySlug = async (req, res) => {
  try {
    const post = await prisma.post.findFirst({
      where: { slug: req.params.slug, published: true },
      include: { author: { select: { name: true } }, category: true, tags: true }
    });
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, content, published, categoryId, tagIds } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const post = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        published: published || false,
        authorId: req.user.id,
        categoryId,
        tags: tagIds ? { connect: tagIds.map(id => ({ id })) } : undefined
      },
      include: { author: true, category: true, tags: true }
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};