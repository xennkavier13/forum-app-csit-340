import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    TextField,
    Divider,
    IconButton,
    Container,
    AppBar,
    Toolbar,
    Stack,
    Paper,
    Pagination,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";
import axios from "axios";

import DeleteIcon from "@mui/icons-material/Delete";
import ReplyIcon from "@mui/icons-material/Reply";
import LogoutIcon from "@mui/icons-material/Logout";
import AddIcon from "@mui/icons-material/Add";
import PersonIcon from "@mui/icons-material/Person"

const Forum = ({ user }) => {
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [newPost, setNewPost] = useState("");
    const [replyText, setReplyText] = useState("");
    const [selectedPost, setSelectedPost] = useState(null);
    const [replyDialogOpen, setReplyDialogOpen] = useState(false);

    const currentUser = user || JSON.parse(localStorage.getItem("user") || "{}");

    const fetchPosts = async () => {
        try {
            const { data } = await axios.get(`http://hyeumine.com/forumGetPosts.php?page=${page}`);
            setPosts(data);
        } catch (err) {
            console.error("Error fetching posts:", err);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, [page]);

    const handleCreatePost = async () => {
        if (!newPost.trim()) return alert("Post cannot be empty!");
        if (!currentUser.id) return alert("Please log in first.");

        try {
            const { data } = await axios.post(
                "http://hyeumine.com/forumNewPost.php",
                new URLSearchParams({ id: currentUser.id, post: newPost }),
                { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
            );
            if (data.success) {
                setNewPost("");
                fetchPosts();
            } else alert("Failed to create post");
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeletePost = async (postId) => {
        try {
            const { data } = await axios.get(`http://hyeumine.com/forumDeletePost.php?id=${postId}`);
            if (data.success) fetchPosts();
            else alert("Failed to delete post");
        } catch (err) {
            console.error(err);
        }
    };

    const handleReply = async (postId) => {
        if (!replyText.trim()) return alert("Reply cannot be empty!");
        if (!currentUser.id) return alert("Please log in first.");

        try {
            const { data } = await axios.post(
                "http://hyeumine.com/forumReplyPost.php",
                new URLSearchParams({ user_id: currentUser.id, post_id: postId, reply: replyText }),
                { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
            );
            if (data.success) {
                setReplyText("");
                setSelectedPost(null);
                setReplyDialogOpen(false);
                fetchPosts();
            } else alert("Failed to reply");
        } catch (err) {
            console.error(err);
        }
    };


    const handleDeleteReply = async (replyId) => {
        try {
            const { data } = await axios.get(`http://hyeumine.com/forumDeleteReply.php?id=${replyId}`);
            if (data.success) fetchPosts();
            else alert("Failed to delete reply");
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        alert("Logged out successfully!");
        window.location.href = "/";
    };

    const openReplyDialog = (postId) => {
        setSelectedPost(postId);
        setReplyDialogOpen(true);
    };

    const closeReplyDialog = () => {
        setReplyDialogOpen(false);
        setReplyText("");
        setSelectedPost(null);
    };

    return (
        <Box
            sx={{
                width: "100vw",
                minHeight: "100vh",
                bgcolor: "#1b1b1c",
                overflowX: "hidden",
                boxSizing: "border-box",
            }}
        >

            <AppBar position="static" elevation={1} sx={{ bgcolor: "#1975d1" }}>
                <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "white" }}>
                        Forum App
                    </Typography>
                    <Button
                        color="inherit"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{ textTransform: "none", color: "white", "&:hover": { bgcolor: "#1565c0", }, }}
                    >
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ width: "100%", overflowX: "hidden", boxSizing: "border-box", padding: "35px" }}>
                <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 3, bgcolor: "#252728" }}>
                    <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ color: "white" }}>
                        Create a New Post
                    </Typography>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                        <TextField
                            fullWidth
                            multiline
                            minRows={2}
                            placeholder="What's on your mind?"
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            sx={{
                                bgcolor: "#323233",
                                "& .MuiInputBase-input": { color: "white" },
                                "& .MuiOutlinedInput-notchedOutline": { borderColor: "#555" },
                                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#777" },
                                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#bbb" },
                                "& .MuiInputBase-input::placeholder": { color: "#aaa" },
                            }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            onClick={handleCreatePost}
                            sx={{ alignSelf: "flex-start", color: "white", "&:hover": { bgcolor: "#1565c0", }, }}
                        >
                            Post
                        </Button>
                    </Stack>
                </Paper>

                <Stack spacing={3}>
                    {posts.length === 0 ? (
                        <Typography align="center" color="text.secondary">
                            No posts yet
                        </Typography>
                    ) : (
                        posts.map((post) => (
                            <Card key={post.id} elevation={2} sx={{ borderRadius: 3, p: 2, bgcolor: "#262829" }}>
                                <CardContent>
                                    <Stack direction="row" spacing={2} alignItems="center" mb={1}>
                                        <Avatar sx={{ bgcolor: "#3f51b5" }}>
                                            <PersonIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="subtitle1" fontWeight="bold" sx={{ color: "white" }}>
                                                {post.user || "Unknown"}
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    <Typography variant="body1" sx={{ mb: 2, color: "white", wordBreak: 'break-word' }}>
                                        {post.post}
                                    </Typography>

                                    <Divider sx={{ borderColor: "#444", my: 2 }} />

                                    {post.reply && post.reply.length > 0 && (
                                        <Box
                                            sx={{
                                                pl: 2,
                                                py: 1,
                                                mr: 2, 
                                                borderLeft: "3px solid #555",
                                                bgcolor: "#323233",
                                                borderRadius: 1,
                                            }}
                                        >
                                            <Typography variant="subtitle2" sx={{ mb: 1, color: "#bbb" }}>
                                                Replies:
                                            </Typography>
                                            <List dense>
                                                {post.reply.map((r) => (
                                                    <ListItem
                                                        key={r.id}
                                                        alignItems="center"
                                                        sx={{
                                                            bgcolor: "#252728",
                                                            mb: 1,
                                                            borderRadius: 2,
                                                            boxShadow: 0.5,
                                                            width: "730px"
                                                        }}
                                                    >
                                                        <ListItemAvatar>
                                                            <Avatar sx={{ bgcolor: "#9fa8da" }}>
                                                                <PersonIcon />
                                                            </Avatar>
                                                        </ListItemAvatar>
                                                        <ListItemText
                                                            primary={<Typography fontWeight="bold" sx={{ color: "white" }}>{r.user}</Typography>}
                                                            secondary={
                                                                <Typography 
                                                                    component="span" 
                                                                    variant="body2" 
                                                                    sx={{ 
                                                                        color: "#ccc", 
                                                                        wordBreak: 'break-word',
                                                                    }}
                                                                >
                                                                    {r.reply}
                                                                </Typography>
                                                            }
                                                        />
                                                        {currentUser.id === r.uid && (
                                                            <IconButton
                                                                color="error"
                                                                onClick={() => handleDeleteReply(r.id)}
                                                            >
                                                                <DeleteIcon fontSize="small" sx={{color:'red'}} />
                                                            </IconButton>
                                                        )}
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Box>
                                    )}

                                    <Stack direction="row" spacing={1} mt={2}>
                                        <Chip
                                            icon={<ReplyIcon />}
                                            label="Reply"
                                            variant="outlined"
                                            sx={{ color: "white", borderColor: "#555" }}
                                            onClick={() => openReplyDialog(post.id)}
                                        />
                                        {currentUser.id === post.uid && (
                                            <Chip
                                                icon={<DeleteIcon />}
                                                label="Delete"
                                                color="error"
                                                variant="outlined"
                                                sx={{ borderColor: "red", color: "red" }}
                                                onClick={() => handleDeletePost(post.id)}
                                            />
                                        )}
                                    </Stack>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </Stack>


                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <Pagination
                        count={10}
                        page={page}
                        onChange={(e, value) => setPage(value)}
                        sx={{
                            "& .MuiPaginationItem-root": { color: "white" },
                            "& .Mui-selected": { backgroundColor: "#3f51b5", color: "white" },
                        }}
                    />
                </Box>
            </Container>


            <Dialog
                open={replyDialogOpen}
                onClose={closeReplyDialog}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    sx: {
                        bgcolor: "#1b1b1c",
                        color: "white",
                    }
                }}
            >
                <DialogTitle sx={{ color: "white", borderBottom: "1px solid #444" }}>
                    Reply to Post
                </DialogTitle>
                <DialogContent sx={{ pt: 2 }}>
                    <TextField
                        fullWidth
                        multiline
                        minRows={3}
                        placeholder="Write your reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        sx={{
                            bgcolor: "#323233",
                            borderRadius: 1,
                            "& .MuiInputBase-input": { color: "white" },
                            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#555" },
                            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#777" },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#bbb" },
                            "& .MuiInputBase-input::placeholder": { color: "#aaa" },
                        }}
                    />
                </DialogContent>
                <DialogActions sx={{ borderTop: "1px solid #444" }}>
                    <Button
                        sx={{ color: "white", borderColor: "#555", }}
                        variant="outlined"
                        onClick={closeReplyDialog}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        sx={{ color: "white", "&:hover": { bgcolor: "#1565c0", }, }}
                        onClick={() => handleReply(selectedPost)}
                    >
                        Send
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );

};

export default Forum;
