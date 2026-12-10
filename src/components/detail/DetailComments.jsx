
import { useEffect, useState } from "react";

import {
    getComments,
    createComment,
    createReply,
    updateComment,
    deleteComment
} from "../../api/commentService";

import { useAuth } from "../../hooks/useAuth";

// Mengambil payload API, baik response dibungkus data maupun tidak.
const getPayload = (response) => {
    return response?.data?.data ?? response?.data;
};

export default function DetailComments({ contentId }) {
    const { user } = useAuth();

    // =========================================
    // STATES
    // =========================================

    // Comments
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reply
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState("");
    const [isReplying, setIsReplying] = useState(false);

    // Edit
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    // Delete
    const [deletingId, setDeletingId] = useState(null);

    // Loading
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // Waktu saat ini untuk batas edit 2 menit
    const [currentTime, setCurrentTime] = useState(() => Date.now());

    // =========================================
    // CURRENT TIME
    // =========================================

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // =========================================
    // GET COMMENTS
    // =========================================

    useEffect(() => {
        if (!contentId) {
            setComments([]);
            setIsLoading(false);
            return;
        }

        let isMounted = true;

        const fetchComments = async () => {
            try {
                setIsLoading(true);
                setError("");

                const response = await getComments(contentId, 10, 0);
                const payload = getPayload(response);

                if (isMounted) {
                    setComments(payload?.comments || []);
                }
            } catch (err) {
                console.error("Gagal mengambil komentar:", err);

                if (isMounted) {
                    setError("Gagal memuat komentar.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchComments();

        return () => {
            isMounted = false;
        };
    }, [contentId]);

    // =========================================
    // CREATE COMMENT
    // =========================================

    const handleSubmitComment = async (e) => {
        e.preventDefault();

        const commentText = newComment.trim();

        if (!commentText || isSubmitting) return;

        try {
            setIsSubmitting(true);

            const response = await createComment(
                contentId,
                commentText
            );

            const newCommentData = getPayload(response);

            if (!newCommentData?.comment_id) {
                throw new Error("Response komentar tidak valid.");
            }

            setComments((prev) => [
                {
                    ...newCommentData,
                    replies: []
                },
                ...prev
            ]);

            setNewComment("");
        } catch (err) {
            console.error("Gagal membuat komentar:", err);

            alert(
                err.response?.data?.message ||
                err.message ||
                "Gagal mengirim komentar."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // =========================================
    // CREATE REPLY
    // =========================================

    const handleSubmitReply = async (e, parentCommentId) => {
        e.preventDefault();

        const text = replyText.trim();

        if (!text || isReplying) return;

        try {
            setIsReplying(true);

            const response = await createReply(
                parentCommentId,
                text
            );

            const newReply = getPayload(response);

            if (!newReply?.comment_id || !newReply?.root_comment_id) {
                throw new Error("Response balasan tidak valid.");
            }

            // Seluruh reply, termasuk reply ke reply,
            // tetap ditampilkan dalam daftar root comment.
            setComments((prev) =>
                prev.map((comment) =>
                    Number(comment.comment_id) ===
                    Number(newReply.root_comment_id)
                        ? {
                            ...comment,
                            replies: [
                                ...(comment.replies || []),
                                newReply
                            ]
                        }
                        : comment
                )
            );

            setReplyText("");
            setReplyingTo(null);
        } catch (err) {
            console.error("Gagal membuat reply:", err);

            alert(
                err.response?.data?.message ||
                err.message ||
                "Gagal mengirim balasan."
            );
        } finally {
            setIsReplying(false);
        }
    };

    // =========================================
    // EDIT PERMISSION
    // =========================================

    const canEditComment = (comment) => {
        const createdAt = new Date(
            comment.createdAt ?? comment.created_at
        ).getTime();

        const elapsedTime = currentTime - createdAt;

        const isOwner =
            Number(comment.user_id) === Number(user?.user_id);

        const isWithinTimeLimit =
            Number.isFinite(createdAt) &&
            elapsedTime >= 0 &&
            elapsedTime <= 120000;

        return (
            isOwner &&
            !comment.is_deleted &&
            isWithinTimeLimit
        );
    };

    // =========================================
    // DELETE PERMISSION
    // =========================================

    const canDeleteComment = (comment) => {
        const isOwner =
            Number(comment.user_id) === Number(user?.user_id);

        return isOwner && !comment.is_deleted;
    };

    // =========================================
    // START EDIT
    // =========================================

    const handleStartEdit = (comment) => {
        setEditingId(comment.comment_id);
        setEditText(comment.comment_text);

        // Tutup form reply yang sedang terbuka
        setReplyingTo(null);
        setReplyText("");
    };

    // =========================================
    // UPDATE COMMENT
    // =========================================

    const handleSaveEdit = async (commentId) => {
        const text = editText.trim();

        if (!text || isEditing) return;

        try {
            setIsEditing(true);

            const response = await updateComment(
                commentId,
                text
            );

            const updatedComment = getPayload(response);

            if (!updatedComment?.comment_id) {
                throw new Error("Response update komentar tidak valid.");
            }

            // Update komentar utama atau reply
            setComments((prev) =>
                prev.map((comment) => {
                    // Jika yang diedit komentar utama
                    if (
                        Number(comment.comment_id) ===
                        Number(commentId)
                    ) {
                        return {
                            ...comment,
                            ...updatedComment,
                            replies: comment.replies || []
                        };
                    }

                    // Jika yang diedit adalah reply
                    return {
                        ...comment,
                        replies: (comment.replies || []).map((reply) =>
                            Number(reply.comment_id) === Number(commentId)
                                ? {
                                    ...reply,
                                    ...updatedComment
                                }
                                : reply
                        )
                    };
                })
            );

            setEditingId(null);
            setEditText("");
        } catch (err) {
            console.error("Gagal mengedit komentar:", err);

            alert(
                err.response?.data?.message ||
                err.message ||
                "Gagal mengedit komentar."
            );
        } finally {
            setIsEditing(false);
        }
    };

    // =========================================
    // DELETE COMMENT
    // =========================================

    const handleDeleteComment = async (commentId) => {
        if (deletingId !== null) return;

        const isConfirmed = window.confirm(
            "Apakah kamu yakin ingin menghapus komentar ini?"
        );

        if (!isConfirmed) return;

        try {
            setDeletingId(commentId);

            await deleteComment(commentId);

            // Ambil ulang komentar agar sinkron dengan database.
            const response = await getComments(contentId, 10, 0);
            const payload = getPayload(response);

            setComments(payload?.comments || []);

            // Tutup seluruh form edit dan reply.
            setEditingId(null);
            setEditText("");

            setReplyingTo(null);
            setReplyText("");
        } catch (err) {
            console.error("Gagal menghapus komentar:", err);

            alert(
                err.response?.data?.message ||
                err.message ||
                "Gagal menghapus komentar."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // =========================================
    // RENDER COMMENT / REPLY
    // =========================================

    const renderComment = (comment, isReply = false) => {
        const isEditingThis =
            Number(editingId) === Number(comment.comment_id);

        const isReplyingThis =
            Number(replyingTo) === Number(comment.comment_id);

        return (
            <div
                className={`comment-item ${isReply ? "comment-reply" : ""}`}
                key={comment.comment_id}
            >
                <div className="comment-avatar">
                    {comment.user?.username?.charAt(0).toUpperCase() || "U"}
                </div>

                <div className="comment-body">
                    <strong>
                        {comment.user?.username || "Pengguna"}
                    </strong>

                    {/* COMMENT TEXT / EDIT FORM */}
                    {isEditingThis ? (
                        <form
                            className="comment-form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveEdit(comment.comment_id);
                            }}
                        >
                            <textarea
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                rows={isReply ? 2 : 3}
                                disabled={isEditing}
                            />

                            <div className="comment-actions">
                                <button
                                    type="submit"
                                    disabled={isEditing || !editText.trim()}
                                >
                                    {isEditing ? "Menyimpan..." : "Simpan"}
                                </button>

                                <button
                                    type="button"
                                    disabled={isEditing}
                                    onClick={() => {
                                        setEditingId(null);
                                        setEditText("");
                                    }}
                                >
                                    Batal
                                </button>
                            </div>
                        </form>
                    ) : (
                        <p>
                            {comment.is_deleted
                                ? "Komentar telah dihapus"
                                : comment.comment_text}
                        </p>
                    )}

                    {/* COMMENT ACTION BUTTONS */}
                    <div className="comment-action-buttons">

                        {/* EDIT BUTTON */}
                        {canEditComment(comment) && !isEditingThis && (
                            <button
                                type="button"
                                onClick={() => handleStartEdit(comment)}
                            >
                                Edit
                            </button>
                        )}

                        {/* DELETE BUTTON */}
                        {canDeleteComment(comment) && !isEditingThis && (
                            <button
                                type="button"
                                disabled={deletingId !== null}
                                onClick={() => handleDeleteComment(comment.comment_id)}
                            >
                                {Number(deletingId) === Number(comment.comment_id)
                                    ? "Menghapus..."
                                    : "Hapus"}
                            </button>
                        )}

                        {/* REPLY BUTTON */}
                        {!comment.is_deleted && !isEditingThis && (
                            <button
                                type="button"
                                onClick={() => {
                                    setReplyingTo(
                                        isReplyingThis
                                            ? null
                                            : comment.comment_id
                                    );

                                    setReplyText("");
                                }}
                            >
                                {isReplyingThis ? "Batal Balas" : "Balas"}
                            </button>
                        )}

                    </div>

                    {/* REPLY FORM */}
                    {isReplyingThis && (
                        <form
                            onSubmit={(e) =>
                                handleSubmitReply(e, comment.comment_id)
                            }
                            className="comment-form"
                        >
                            <textarea
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder={`Balas ${comment.user?.username || "pengguna"}...`}
                                rows={2}
                                disabled={isReplying}
                            />

                            <button
                                type="submit"
                                disabled={isReplying || !replyText.trim()}
                            >
                                {isReplying
                                    ? "Mengirim..."
                                    : "Kirim Balasan"}
                            </button>

                            <button
                                type="button"
                                disabled={isReplying}
                                onClick={() => {
                                    setReplyingTo(null);
                                    setReplyText("");
                                }}
                            >
                                Batal
                            </button>
                        </form>
                    )}
                </div>
            </div>
        );
    };

    // =========================================
    // MAIN RENDER
    // =========================================

    return (
        <section
            className="container detail-comments-section"
            style={{ marginTop: "1rem" }}
        >
            <h3 className="section-subtitle">Komentar</h3>

            {/* CREATE COMMENT FORM */}
            <form
                onSubmit={handleSubmitComment}
                className="comment-form"
            >
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Tulis komentar kamu..."
                    rows={3}
                    disabled={isSubmitting}
                />

                <button
                    type="submit"
                    disabled={isSubmitting || !newComment.trim()}
                >
                    {isSubmitting ? "Mengirim..." : "Kirim Komentar"}
                </button>
            </form>

            {/* LOADING */}
            {isLoading && <p>Memuat komentar...</p>}

            {/* ERROR */}
            {error && <p>{error}</p>}

            {/* EMPTY STATE */}
            {!isLoading && !error && comments.length === 0 && (
                <p>
                    Belum ada komentar. Jadilah yang pertama berkomentar!
                </p>
            )}

            {/* COMMENT LIST */}
            {!isLoading && !error && (
                <div className="comment-list">
                    {comments.map((comment) => (
                        <div key={comment.comment_id}>
                            {renderComment(comment)}

                            {/* FLAT REPLIES */}
                            {comment.replies?.map((reply) =>
                                renderComment(reply, true)
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
