import { useEffect, useState } from 'react';
import { MessageSquare, ThumbsUp, Plus, Clock, ChevronRight, Send, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CROP_ICONS } from '../data/diseases';

interface ForumPost {
  id: string;
  created_at: string;
  author_name: string;
  title: string;
  content: string;
  crop: string;
  category: string;
  upvotes: number;
  reply_count: number;
}

interface ForumReply {
  id: string;
  created_at: string;
  author_name: string;
  content: string;
}

const CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'disease-help', label: 'Disease Help' },
  { id: 'treatment', label: 'Treatment Advice' },
  { id: 'prevention', label: 'Prevention Tips' },
  { id: 'market', label: 'Market & Prices' },
  { id: 'general', label: 'General' },
];

export default function CommunityForum() {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [replies, setReplies] = useState<ForumReply[]>([]);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCrop, setNewCrop] = useState('Rice');
  const [newCategory, setNewCategory] = useState('general');
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchPosts(); }, []);

  async function fetchPosts() {
    setLoading(true);
    try {
      const { data } = await supabase.from('forum_posts').select('*').order('created_at', { ascending: false }).limit(50);
      setPosts((data || []) as ForumPost[]);
    } catch {
      // Empty
    }
    setLoading(false);
  }

  async function fetchReplies(postId: string) {
    try {
      const { data } = await supabase.from('forum_replies').select('*').eq('post_id', postId).order('created_at', { ascending: true });
      setReplies((data || []) as ForumReply[]);
    } catch {
      setReplies([]);
    }
  }

  async function createPost() {
    if (!newTitle || !newContent) return;
    setSubmitting(true);
    try {
      await supabase.from('forum_posts').insert({
        author_name: newAuthor || 'Anonymous Farmer',
        title: newTitle,
        content: newContent,
        crop: newCrop,
        category: newCategory,
        author_id: 'demo',
      });
      setShowNewPost(false);
      setNewTitle('');
      setNewContent('');
      setNewAuthor('');
      fetchPosts();
    } catch {
      // Silently fail
    }
    setSubmitting(false);
  }

  async function addReply() {
    if (!replyText || !selectedPost) return;
    setSubmitting(true);
    try {
      await supabase.from('forum_replies').insert({
        post_id: selectedPost.id,
        author_name: 'Anonymous Farmer',
        content: replyText,
        author_id: 'demo',
      });
      await supabase.from('forum_posts').update({ reply_count: selectedPost.reply_count + 1 }).eq('id', selectedPost.id);
      setReplyText('');
      fetchReplies(selectedPost.id);
      fetchPosts();
    } catch {
      // Silently fail
    }
    setSubmitting(false);
  }

  async function upvote(post: ForumPost) {
    try {
      await supabase.from('forum_posts').update({ upvotes: post.upvotes + 1 }).eq('id', post.id);
      fetchPosts();
    } catch {
      // Silently fail
    }
  }

  function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHrs = diffMs / (1000 * 60 * 60);
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${Math.round(diffHrs)}h ago`;
    if (diffHrs < 168) return `${Math.round(diffHrs / 24)}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  const filteredPosts = category === 'all' ? posts : posts.filter(p => p.category === category);

  // Post detail view
  if (selectedPost) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={() => setSelectedPost(null)} className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline mb-6 font-medium">
          Back to forum
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold flex-shrink-0">
              {selectedPost.author_name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedPost.title}</h2>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-400 dark:text-gray-500">
                <span className="font-medium text-gray-600 dark:text-gray-400">{selectedPost.author_name}</span>
                <span>{formatDate(selectedPost.created_at)}</span>
                {selectedPost.crop && <span className="flex items-center gap-1">{CROP_ICONS[selectedPost.crop as keyof typeof CROP_ICONS] || ''} {selectedPost.crop}</span>}
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">{CATEGORIES.find(c => c.id === selectedPost.category)?.label || selectedPost.category}</span>
              </div>
              <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{selectedPost.content}</p>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button onClick={() => upvote(selectedPost)} className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  <ThumbsUp className="w-4 h-4" /> {selectedPost.upvotes}
                </button>
                <span className="flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500">
                  <MessageSquare className="w-4 h-4" /> {selectedPost.reply_count} replies
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Replies */}
        <div className="mt-6 space-y-4">
          {replies.map(reply => (
            <div key={reply.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-700 dark:text-blue-400 text-xs font-bold flex-shrink-0">
                  {reply.author_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{reply.author_name}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">{formatDate(reply.created_at)}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{reply.content}</p>
                </div>
              </div>
            </div>
          ))}

          {replies.length === 0 && (
            <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No replies yet. Be the first to help!</p>
          )}
        </div>

        {/* Reply form */}
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="flex-1">
              <textarea
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                rows={3}
                placeholder="Share your experience or advice..."
                className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none focus:outline-none"
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={addReply}
                  disabled={!replyText || submitting}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Farmer Community</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Share knowledge, ask questions, help fellow farmers</p>
        </div>
        <button
          onClick={() => setShowNewPost(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-500 shadow-md shadow-emerald-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              category === cat.id
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="text-center py-16">
          <MessageSquare className="w-16 h-16 text-gray-200 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-400 dark:text-gray-500">No discussions yet</h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start a conversation with fellow farmers</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPosts.map(post => (
            <button
              key={post.id}
              onClick={() => { setSelectedPost(post); fetchReplies(post.id); }}
              className="w-full text-left bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-700 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-sm font-bold flex-shrink-0">
                  {post.author_name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">{post.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-400 dark:text-gray-500">
                    <span className="font-medium text-gray-500 dark:text-gray-400">{post.author_name}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDate(post.created_at)}</span>
                    {post.crop && <span>{CROP_ICONS[post.crop as keyof typeof CROP_ICONS] || ''} {post.crop}</span>}
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{post.upvotes}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{post.reply_count}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl border border-gray-200 dark:border-gray-700">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Start a Discussion</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Ask questions or share your farming experience</p>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Name</label>
                <input value={newAuthor} onChange={e => setNewAuthor(e.target.value)} placeholder="Optional — defaults to Anonymous Farmer" className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Title</label>
                <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="What's your question or topic?" className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Crop</label>
                  <select value={newCrop} onChange={e => setNewCrop(e.target.value)} className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400">
                    {['Rice', 'Wheat', 'Tomato', 'Potato', 'Maize', 'Cotton', 'Soybean', 'Sugarcane'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category</label>
                  <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400">
                    {CATEGORIES.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Content</label>
                <textarea value={newContent} onChange={e => setNewContent(e.target.value)} rows={4} placeholder="Describe your situation, question, or advice in detail..." className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 resize-none" />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-3">
              <button onClick={() => setShowNewPost(false)} className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-all">Cancel</button>
              <button onClick={createPost} disabled={!newTitle || !newContent || submitting} className="px-5 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-500 shadow-md shadow-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                {submitting ? 'Posting...' : 'Post Discussion'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
