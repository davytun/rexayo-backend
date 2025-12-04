import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { posts: true } } }
    });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    
    const category = await prisma.category.findUnique({
      where: { slug: req.params.slug }
    });
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    
    const posts = await prisma.post.findMany({
      where: { categoryId: category.id, published: true },
      include: { author: { select: { name: true } }, category: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    });
    
    const total = await prisma.post.count({ 
      where: { categoryId: category.id, published: true } 
    });
    
    res.json({
      category,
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

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const category = await prisma.category.create({ 
      data: { name, slug } 
    });
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};