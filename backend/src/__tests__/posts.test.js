import mongoose from 'mongoose'
import { describe, expect, test, beforeEach } from '@jest/globals'
import {
  createPost,
  listAllPosts,
  listPostsByAuthor,
  listPostsByTag,
  getPostById,
  updatePostById,
  deletePostById,
} from '../services/posts.js'
import { Post } from '../db/models/post.js'

const samplePosts = [
  { title: 'title 1', author: 'author 1', tags: ['tag1'] },
  { title: 'title 2', author: 'author 2', tags: ['tag2'] },
  { title: 'title 3', author: 'author 3', tags: ['tag3'] },
]

let createdSamplePosts = []
beforeEach(async () => {
  await Post.deleteMany({})
  createdSamplePosts = []
  for (const post of samplePosts) {
    const createdPost = new Post(post)
    createdSamplePosts.push(await createdPost.save())
  }
})

describe('list posts', () => {
  test('should return all posts', async () => {
    const posts = await listAllPosts()
    expect(posts.length).toEqual(createdSamplePosts.length)
  })
  test('should list all posts by author', async () => {
    const posts = await listPostsByAuthor('author 1')
    expect(posts.length).toBe(1)
  })
  test('should list posts by tag', async () => {
    const posts = await listPostsByTag('tag1')
    expect(posts.length).toBe(1)
  })
})

describe('creating posts', () => {
  test('with all params should succeed', async () => {
    const post = {
      title: 'title test',
      author: 'author test',
      contents: 'contents test',
      tags: ['mongoose', 'mongodb'],
    }
    const createdPost = await createPost(post)
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
  })
  test('without title should fail', async () => {})
  test('with minimal parameters should succeed', async () => {})
})

describe('get posts by id', () => {
  test('should get post by id', async () => {
    const post = await getPostById(createdSamplePosts[0]._id)
    expect(post.toObject()).toEqual(createdSamplePosts[0].toObject())
  })
})

describe('updating posts', () => {
  test('should update post property', async () => {
    const updatedAuthor = 'Test update author'
    await updatePostById(createdSamplePosts[0]._id, {
      author: updatedAuthor,
    })
    const updatedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(updatedPost).not.toBeNull()
    expect(updatedPost.author).toBe(updatedAuthor)
    expect(updatedPost.title).toBe(createdSamplePosts[0].title)
    expect(updatedPost.tags).toEqual(createdSamplePosts[0].tags)
  })
})

describe('deleting posts', () => {
  test('should remove post', async () => {
    const result = await deletePostById(createdSamplePosts[0]._id)
    expect(result.deletedCount).toEqual(1)
    const deletedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(deletedPost).toEqual(null)
  })
})
