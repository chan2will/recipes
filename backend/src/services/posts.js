import mongoose from 'mongoose'
import { Post } from '../db/models/post.js'
import { User } from '../db/models/user.js'

export class PostAuthorError extends Error {}

export async function createPost(userId, { title, contents, tags }) {
  const post = new Post({ title, author: userId, contents, tags })
  return await post.save()
}

async function listPosts(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  return await Post.find(query).sort({ [sortBy]: sortOrder })
}

export async function listAllPosts(options) {
  return await listPosts({}, options)
}

export async function listPostsByAuthor(authorIdentifier, options) {
  if (mongoose.isValidObjectId(authorIdentifier)) {
    return await listPosts({ author: authorIdentifier }, options)
  }

  const user = await User.findOne({ username: authorIdentifier })
  if (!user) return []
  return await listPosts({ author: user._id }, options)
}

export async function listPostsByTag(tags, options) {
  return await listPosts({ tags }, options)
}

export async function getPostById(postId) {
  return await Post.findById(postId)
}

export async function updatePostById(
  userId,
  postId,
  { title, contents, tags },
) {
  return await Post.findOneAndUpdate(
    { _id: postId, author: userId },
    { $set: { title, contents, tags } },
    { new: true },
  )
}

export async function deletePostById(userId, postId) {
  return await Post.deleteOne({ _id: postId, author: userId })
}
