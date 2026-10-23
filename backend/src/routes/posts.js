import {
  listAllPosts,
  listPostsByAuthor,
  listPostsByTag,
  getPostById,
  updatePostById,
  deletePostById,
  createPost,
  PostAuthorError,
} from '../services/posts.js'
import { requireAuth } from '../middleware/jwt.js'

export function postRoutes(app) {
  app.get('/api/v1/posts', async (req, res) => {
    const { author, tags, sortBy, sortOrder } = req.query
    let posts
    if (author) {
      posts = await listPostsByAuthor(author, { sortBy, sortOrder })
    } else if (tags) {
      posts = await listPostsByTag(tags.split(','), { sortBy, sortOrder })
    } else {
      posts = await listAllPosts({ sortBy, sortOrder })
    }
    res.json(posts)
  })

  app.get('/api/v1/posts/:id', async (req, res) => {
    const post = await getPostById(req.params.id)
    if (!post) {
      return res.status(404).json({ error: 'Post not found' })
    }
    res.json(post)
  })

  app.post('/api/v1/posts', requireAuth, async (req, res, next) => {
    try {
      const newPost = await createPost(req.auth.userId, req.body)
      res.status(201).json(newPost)
    } catch (error) {
      if (error instanceof PostAuthorError) {
        return res.status(400).json({ error: error.message })
      }
      next(error)
    }
  })

  app.patch('/api/v1/posts/:id', requireAuth, async (req, res) => {
    const updatedPost = await updatePostById(
      req.auth.userId,
      req.params.id,
      req.body,
    )
    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' })
    }
    res.json(updatedPost)
  })

  app.delete('/api/v1/posts/:id', requireAuth, async (req, res) => {
    const deletedPost = await deletePostById(req.auth.userId, req.params.id)
    if (!deletedPost) {
      return res.status(404).json({ error: 'Post not found' })
    }
    res.json({ message: 'Post deleted successfully' })
  })
}
