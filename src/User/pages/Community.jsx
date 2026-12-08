
import { useEffect, useState } from 'react'
import {
    FaUsers,
    FaHeart,
    FaRegComment,
    FaTrash,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaLeaf,
    FaCalendarAlt,
    FaRegSmile,
    FaComments,
    FaCheckCircle
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function Community() {

    const [posts, setPosts] = useState([])
    const [activities, setActivities] = useState([])
    const [activityId, setActivityId] = useState('')
    const [content, setContent] = useState('')
    const [commentInputs, setCommentInputs] = useState({})
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState('')
    const [loading, setLoading] = useState(true)
    const [posting, setPosting] = useState(false)

    const token = localStorage.getItem('token') || sessionStorage.getItem('token')

    let user = {}

    try {
        user = JSON.parse(localStorage.getItem('user') || '{}')
    } catch (error) {
        user = {}
    }

    const reqHeader = {
        Authorization: `Bearer ${token}`
    }

    // Show Message
    const showMessage = (text, type = 'success') => {
        setMessage(text)
        setMessageType(type)
    }

    // Get All Posts
    const getPosts = async () => {
        try {
            const result = await commonAPI.get('/posts', {
                headers: reqHeader
            })

            setPosts(Array.isArray(result.data) ? result.data : [])

        } catch (error) {
            console.log(error)
            showMessage('Unable to load community posts.', 'error')
        } finally {
            setLoading(false)
        }
    }

    // Get Activities
    const getActivities = async () => {
        try {
            const result = await commonAPI.get('/activities')

            const data = Array.isArray(result.data)
                ? result.data
                : result.data.activities || []

            setActivities(data)

        } catch (error) {
            console.log(error)
        }
    }

    // Create Post
    const handleCreatePost = async (e) => {
        e.preventDefault()

        if (!activityId || !content.trim()) {
            showMessage('Please select an activity and enter your experience.', 'error')
            return
        }

        try {
            setPosting(true)
            setMessage('')

            await commonAPI.post('/post/add', {
                activityId,
                content
            }, {
                headers: reqHeader
            })

            setContent('')
            setActivityId('')

            await getPosts()

            showMessage('Your experience has been shared successfully!')

        } catch (error) {
            showMessage(
                error.response?.data?.msg || error.response?.data || 'Unable to create post.',
                'error'
            )
        } finally {
            setPosting(false)
        }
    }

    // Like / Unlike
    const handleLike = async (id) => {
        try {
            await commonAPI.put(`/post/like/${id}`, {}, {
                headers: reqHeader
            })

            getPosts()

        } catch (error) {
            console.log(error)
        }
    }

    // Add Comment
    const handleComment = async (id) => {
        const text = commentInputs[id]

        if (!text?.trim()) {
            showMessage('Please enter a comment.', 'error')
            return
        }

        try {
            await commonAPI.post(`/post/comment/${id}`, {
                text
            }, {
                headers: reqHeader
            })

            setCommentInputs(prev => ({
                ...prev,
                [id]: ''
            }))

            await getPosts()

        } catch (error) {
            showMessage(
                error.response?.data?.msg || error.response?.data || 'Unable to add comment.',
                'error'
            )
        }
    }

    // Delete Own Post
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return

        try {
            await commonAPI.delete(`/post/delete/${id}`, {
                headers: reqHeader
            })

            await getPosts()
            showMessage('Post deleted successfully!')

        } catch (error) {
            showMessage(
                error.response?.data?.msg || error.response?.data || 'Unable to delete post.',
                'error'
            )
        }
    }

    useEffect(() => {
        getPosts()
        getActivities()
    }, [])

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-5xl">

                {/* Hero Section */}
                <section className="relative mb-9 overflow-hidden rounded-[28px] bg-[#49352B] px-7 py-10 shadow-lg md:px-11 md:py-12">

                    <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#C76532]/20 blur-3xl"></div>

                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#A3AD87]/20 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div className="max-w-2xl">

                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A3AD87]/30 bg-[#A3AD87]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#D1D9C2]">
                                <FaLeaf />
                                Together We Experience
                            </div>

                            <h1 className="text-3xl font-extrabold text-[#F7F0E5] md:text-4xl">
                                Mingleo Community
                            </h1>

                            <p className="mt-3 text-sm leading-7 text-[#F7F0E5]/70 md:text-base">
                                Every activity creates a memory. Share your experiences, connect with others and inspire new adventures.
                            </p>

                        </div>

                        <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#C76532] text-4xl text-white sm:flex">
                            <FaUsers />
                        </div>

                    </div>

                </section>


                {/* Message */}
                {message && (
                    <div className={`mb-6 flex items-center gap-3 rounded-xl p-4 text-sm font-semibold ${
                        messageType === 'success'
                            ? 'bg-[#A3AD87]/30 text-[#49352B]'
                            : 'bg-red-100 text-red-700'
                    }`}>
                        {messageType === 'success'
                            ? <FaCheckCircle />
                            : <FaRegSmile />
                        }
                        {message}
                    </div>
                )}


                {/* Create Post */}
                <section className="mb-10 overflow-hidden rounded-[24px] border border-[#49352B]/10 bg-white shadow-sm">

                    <div className="border-b border-[#49352B]/10 bg-[#A3AD87]/20 px-6 py-5 sm:px-8">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C76532]/10 text-xl text-[#C76532]">
                                <FaRegSmile />
                            </div>

                            <div>
                                <h2 className="text-xl font-extrabold text-[#49352B]">
                                    Share Your Experience
                                </h2>

                                <p className="mt-1 text-sm text-[#49352B]/60">
                                    Tell the community about your memorable moments.
                                </p>
                            </div>

                        </div>

                    </div>


                    <form
                        onSubmit={handleCreatePost}
                        className="p-6 sm:p-8"
                    >

                        <label className="mb-2 block text-sm font-bold text-[#49352B]">
                            Select Activity
                        </label>

                        <select
                            value={activityId}
                            onChange={e => setActivityId(e.target.value)}
                            className="mb-6 w-full rounded-xl border border-[#49352B]/15 bg-[#F7F0E5]/60 px-4 py-3.5 text-sm text-[#49352B] outline-none transition focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10"
                        >
                            <option value="">Choose an activity</option>

                            {activities.map(activity => (
                                <option key={activity._id} value={activity._id}>
                                    {activity.title} - {activity.location}
                                </option>
                            ))}
                        </select>


                        <label className="mb-2 block text-sm font-bold text-[#49352B]">
                            Your Experience
                        </label>

                        <textarea
                            value={content}
                            onChange={e => setContent(e.target.value)}
                            placeholder="Tell everyone about your experience..."
                            className="mb-5 w-full resize-none rounded-xl border border-[#49352B]/15 bg-[#F7F0E5]/60 p-4 text-sm leading-7 text-[#49352B] outline-none transition placeholder:text-[#49352B]/40 focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10"
                            rows="4"
                        />

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                            <p className="text-xs text-[#49352B]/50">
                                <FaHeart className="mr-1 inline text-[#C76532]" />
                                Your story might inspire someone!
                            </p>

                            <button
                                type="submit"
                                disabled={posting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C76532] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition duration-300 hover:bg-[#49352B] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <FaPaperPlane />
                                {posting ? 'Sharing...' : 'Share Post'}
                            </button>

                        </div>

                    </form>

                </section>


                {/* Community Posts Heading */}
                <section>

                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#C76532]">
                                Community Stories
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold text-[#49352B] md:text-3xl">
                                Community Experiences
                            </h2>

                            <p className="mt-2 text-sm text-[#49352B]/60">
                                Real experiences shared by the Mingleo community.
                            </p>
                        </div>

                        <span className="w-fit rounded-full bg-[#A3AD87]/30 px-4 py-2 text-sm font-bold text-[#49352B]">
                            {posts.length} Posts
                        </span>

                    </div>


                    {/* Posts */}
                    <div className="space-y-6">

                        {loading ? (

                            <div className="rounded-2xl bg-white py-16 text-center shadow-sm">

                                <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>

                                <p className="font-semibold text-[#49352B]">
                                    Loading community experiences...
                                </p>

                            </div>

                        ) : posts.map(post => (

                            <article
                                key={post._id}
                                className="overflow-hidden rounded-[24px] border border-[#49352B]/10 bg-white shadow-sm transition duration-300 hover:shadow-md"
                            >

                                {/* Post Header */}
                                <div className="flex items-start justify-between gap-3 p-6 sm:px-7">

                                    <div className="flex min-w-0 items-start gap-4">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C76532]/10 text-lg font-extrabold uppercase text-[#C76532]">
                                            {post.userId?.username?.charAt(0) || 'U'}
                                        </div>

                                        <div className="min-w-0">

                                            <h3 className="font-extrabold text-[#49352B]">
                                                {post.userId?.username || 'User'}
                                            </h3>

                                            <p className="mt-1 text-sm font-semibold text-[#C76532]">
                                                {post.activityId?.title || 'Activity'}
                                            </p>

                                            <p className="mt-2 flex items-start gap-2 text-xs text-[#49352B]/55">
                                                <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#C76532]" />
                                                {post.activityId?.location || 'Location'}
                                                {post.activityId?.district
                                                    ? `, ${post.activityId.district}`
                                                    : ''}
                                            </p>

                                            <p className="mt-2 flex items-center gap-2 text-xs text-[#49352B]/45">
                                                <FaCalendarAlt className="text-[#A3AD87]" />
                                                {post.createdAt
                                                    ? new Date(post.createdAt).toLocaleDateString('en-IN', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })
                                                    : ''}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Delete Own Post */}
                                    {String(post.userId?._id) === String(user._id) && (
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(post._id)}
                                            className="shrink-0 rounded-xl p-3 text-[#49352B]/40 transition hover:bg-red-50 hover:text-red-600"
                                            title="Delete Post"
                                        >
                                            <FaTrash />
                                        </button>
                                    )}

                                </div>


                                {/* Post Content */}
                                <div className="mx-6 rounded-2xl bg-[#F7F0E5] p-5 sm:mx-7 sm:p-6">

                                    <p className="whitespace-pre-wrap text-sm leading-7 text-[#49352B]">
                                        {post.content}
                                    </p>

                                </div>


                                {/* Like and Comment Count */}
                                <div className="mx-6 mt-5 flex flex-wrap items-center gap-4 border-b border-[#49352B]/10 pb-5 sm:mx-7">

                                    <button
                                        type="button"
                                        onClick={() => handleLike(post._id)}
                                        className="inline-flex items-center gap-2 rounded-full bg-[#F8E5D9] px-5 py-2.5 text-sm font-bold text-[#C76532] transition hover:bg-[#C76532] hover:text-white"
                                    >
                                        <FaHeart />
                                        Like ({post.likes?.length || 0})
                                    </button>

                                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#49352B]/60">
                                        <FaRegComment className="text-[#A3AD87]" />
                                        {post.comments?.length || 0} Comments
                                    </span>

                                </div>


                                {/* Comments */}
                                <div className="p-6 sm:px-7">

                                    <h4 className="mb-5 flex items-center gap-2 font-extrabold text-[#49352B]">
                                        <FaComments className="text-[#C76532]" />
                                        Comments
                                    </h4>


                                    {post.comments?.map(comment => (

                                        <div
                                            key={comment._id}
                                            className="mb-3 flex gap-3 rounded-xl bg-[#F7F0E5]/80 p-4"
                                        >

                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#A3AD87]/30 text-sm font-bold text-[#49352B]">
                                                {comment.userId?.username?.charAt(0) || 'U'}
                                            </div>

                                            <div>
                                                <p className="text-sm font-bold text-[#49352B]">
                                                    {comment.userId?.username || 'User'}
                                                </p>

                                                <p className="mt-1 text-sm leading-6 text-[#49352B]/70">
                                                    {comment.text}
                                                </p>
                                            </div>

                                        </div>

                                    ))}


                                    {(!post.comments || post.comments.length === 0) && (
                                        <div className="mb-4 rounded-xl bg-[#A3AD87]/15 px-4 py-5 text-center">

                                            <FaRegComment className="mx-auto mb-2 text-xl text-[#A3AD87]" />

                                            <p className="text-sm text-[#49352B]/60">
                                                No comments yet. Be the first to comment!
                                            </p>

                                        </div>
                                    )}


                                    {/* Add Comment */}
                                    <div className="mt-5 flex gap-2">

                                        <input
                                            type="text"
                                            value={commentInputs[post._id] || ''}
                                            onChange={e => setCommentInputs(prev => ({
                                                ...prev,
                                                [post._id]: e.target.value
                                            }))}
                                            onKeyDown={e => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault()
                                                    handleComment(post._id)
                                                }
                                            }}
                                            placeholder="Write a comment..."
                                            className="min-w-0 flex-1 rounded-xl border border-[#49352B]/15 bg-[#F7F0E5]/60 px-4 py-3 text-sm text-[#49352B] outline-none transition placeholder:text-[#49352B]/40 focus:border-[#C76532]"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => handleComment(post._id)}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-[#49352B] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#C76532]"
                                        >
                                            <FaPaperPlane />
                                            <span className="hidden sm:inline">Send</span>
                                        </button>

                                    </div>

                                </div>

                            </article>

                        ))}


                        {/* Empty State */}
                        {!loading && posts.length === 0 && (

                            <div className="rounded-[24px] border border-[#49352B]/10 bg-white px-6 py-14 text-center shadow-sm">

                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/25 text-3xl text-[#71805B]">
                                    <FaUsers />
                                </div>

                                <h3 className="mt-6 text-xl font-extrabold text-[#49352B]">
                                    No Community Posts Yet
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
                                    Be the first to share your activity experience and inspire others in the Mingleo community!
                                </p>

                            </div>

                        )}

                    </div>

                </section>


                {/* Bottom Message */}
                <section className="mt-10 rounded-[24px] border border-[#A3AD87]/40 bg-[#A3AD87]/20 px-6 py-8 text-center">

                    <FaHeart className="mx-auto text-2xl text-[#C76532]" />

                    <h3 className="mt-3 text-xl font-extrabold text-[#49352B]">
                        Every Experience Deserves to Be Shared.
                    </h3>

                    <p className="mt-2 text-sm text-[#49352B]/65">
                        Connect, inspire and create beautiful memories together with Mingleo.
                    </p>

                </section>

            </div>

        </div>
    )
}

export default Community
