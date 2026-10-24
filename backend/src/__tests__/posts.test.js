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
import { User } from '../db/models/user.js'

const samplePosts = [
  { title: 'title 1', username: 'author 1', tags: ['tag1'] },
  { title: 'title 2', username: 'author 2', tags: ['tag2'] },
  { title: 'title 3', username: 'author 3', tags: ['tag3'] },
]

let createdSamplePosts = []
beforeEach(async () => {
  await Post.deleteMany({})
  await User.deleteMany({})
  createdSamplePosts = []
  for (const [index, samplePost] of samplePosts.entries()) {
    const user = await new User({
      username: samplePost.username,
      email: `${index}@example.com`,
      password: 'password',
    }).save()
    const createdPost = new Post({
      title: samplePost.title,
      author: user._id,
      contents: `contents ${index + 1}`,
      tags: samplePost.tags,
    })
    createdSamplePosts.push(await createdPost.save())
  }
})

describe('list posts', () => {
  test('should return all posts', async () => {
    const posts = await listAllPosts()
    expect(posts.length).toEqual(createdSamplePosts.length)
  })
  test('should list all posts by author', async () => {
    const posts = await listPostsByAuthor(createdSamplePosts[0].author)
    expect(posts.length).toBe(1)
  })
  test('should list all posts by author username', async () => {
    const posts = await listPostsByAuthor(samplePosts[0].username)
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
      contents: 'contents test',
      tags: ['mongoose', 'mongodb'],
    }
    const author = createdSamplePosts[0].author
    const createdPost = await createPost(author, post)
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
    expect(createdPost.author.toString()).toBe(author.toString())
  })
  test('uses the authenticated author instead of a supplied author', async () => {
    const author = createdSamplePosts[0].author
    const createdPost = await createPost(author, {
      title: 'title test',
      author: createdSamplePosts[1].author,
      contents: 'contents test',
    })
    expect(createdPost.author.toString()).toBe(author.toString())
  })
  test('without title should fail', async () => {
    await expect(
      createPost(createdSamplePosts[0].author, {
        contents: 'contents test',
      }),
    ).rejects.toThrow('title')
  })
  test('with minimal parameters should succeed', async () => {
    const createdPost = await createPost(createdSamplePosts[0].author, {
      title: 'minimal post',
    })
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
    expect(createdPost.tags).toEqual([])
    expect(createdPost.contents).toBeUndefined()
  })
})

describe('get posts by id', () => {
  test('should get post by id', async () => {
    const post = await getPostById(createdSamplePosts[0]._id)
    expect(post.toObject()).toEqual(createdSamplePosts[0].toObject())
  })
})

describe('updating posts', () => {
  test('should update post property', async () => {
    const originalAuthor = createdSamplePosts[0].author
    const updatedTitle = 'Test update title'
    await updatePostById(originalAuthor, createdSamplePosts[0]._id, {
      title: updatedTitle,
    })
    const updatedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(updatedPost).not.toBeNull()
    expect(updatedPost.author.toString()).toBe(originalAuthor.toString())
    expect(updatedPost.title).toBe(updatedTitle)
    expect(updatedPost.tags).toEqual(createdSamplePosts[0].tags)
  })

  test('should not update a post owned by another user', async () => {
    const result = await updatePostById(
      createdSamplePosts[1].author,
      createdSamplePosts[0]._id,
      { title: 'Unauthorized update' },
    )
    expect(result).toBeNull()
  })
})

describe('deleting posts', () => {
  test('should remove post', async () => {
    const result = await deletePostById(
      createdSamplePosts[0].author,
      createdSamplePosts[0]._id,
    )
    expect(result.deletedCount).toEqual(1)
    const deletedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(deletedPost).toEqual(null)
  })

  test('should not remove a post owned by another user', async () => {
    const result = await deletePostById(
      createdSamplePosts[1].author,
      createdSamplePosts[0]._id,
    )
    expect(result.deletedCount).toEqual(0)
    expect(await Post.findById(createdSamplePosts[0]._id)).not.toBeNull()
  })
})
