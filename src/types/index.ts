export interface User {
  id: string
  username: string
  displayName: string
  avatar: string
  banner?: string
  bio?: string
  verified: boolean
  followersCount: number
  followingCount: number
  isFollowing?: boolean
  isFollowedBy?: boolean
  isPremium?: boolean
}

export interface Comment {
  id: string
  author: User
  content: string
  createdAt: string
  likes: number
  isLiked?: boolean
  replyTo?: string // Post ID or Comment ID
}

export interface Post {
  id: string
  author: User
  content: string
  createdAt: string
  likes: number
  retweets: number
  replies: number
  bookmarks: number
  isLiked?: boolean
  isRetweeted?: boolean
  isBookmarked?: boolean
  media?: Media[]
  replyTo?: string
  quotedPost?: Post
  retweetedBy?: User
  poll?: Poll
  comments?: Comment[]
}

export interface Media {
  id: string
  type: 'image' | 'video' | 'gif'
  url: string
  alt?: string
}

export interface Poll {
  id: string
  options: PollOption[]
  endsAt: string
  voted?: number
}

export interface PollOption {
  id: string
  label: string
  votes: number
}

export interface Trend {
  id: string
  title: string
  category?: string
  postCount?: string
  trending?: boolean
}

export interface Notification {
  id: string
  type: 'like' | 'retweet' | 'reply' | 'follow' | 'mention'
  user: User
  post?: Post
  createdAt: string
}

export interface Message {
  id: string
  sender: User
  recipient: User
  content: string
  createdAt: string
  read: boolean
}

export interface Conversation {
  id: string
  participants: User[]
  lastMessage?: Message
  unreadCount: number
}

