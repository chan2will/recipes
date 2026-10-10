import mongoose from 'mongoose'
import { describe, expect, test } from '@jest/globals'
import { createPost } from '../services/posts.js'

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
})
