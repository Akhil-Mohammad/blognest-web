import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  InputBase,
  Tabs,
  Tab,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const blogs = [
  {
    id: 1,
    category: "In Fourth Wave",
    author: "Linda Caroll",
    title: "Why Is Undressing For Rich Men A Girl’s Best Career Option?",
    description:
      "We need to talk about the Bop House girls and how Only Fans culture is affecting both girls and boys today.",
    image: "https://source.unsplash.com/400x300/?girl,lifestyle",
    views: "9.4K",
    comments: 168,
    time: "4d ago",
  },
  {
    id: 2,
    category: "In Level Up Coding",
    author: "Varsha Das",
    title: "37 Lessons From My 7 Years in Software Engineering",
    description:
      "These are the lessons you will never find in degrees or tutorials.",
    image: "https://source.unsplash.com/400x300/?coding,software",
    views: "2.9K",
    comments: 51,
    time: "Jun 9",
  },
];

const staffPicks = [
  "Gorgeous Lies My Dad Told Me",
  "Three hours of vibe design",
  "How AI can help human writers",
];

const recommendedTopics = [
  "Programming",
  "Self Improvement",
  "Data Science",
  "Writing",
  "Technology",
  "AI",
];

const HomePage = () => {
  return (
    <Box sx={{ display: "flex", bgcolor: "#fff" }}>
      {/* Main Content */}
      <Box sx={{ flex: 3, px: 3 }}>
        {/* Header */}
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{ borderBottom: "1px solid #e0e0e0" }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
              BlogNest
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#f5f5f5",
                px: 2,
                py: 0.5,
                borderRadius: "20px",
                width: "300px",
              }}
            >
              <SearchIcon sx={{ color: "gray" }} />
              <InputBase
                placeholder="Search…"
                sx={{ ml: 1, flex: 1 }}
              />
            </Box>

            <Button
              variant="contained"
              sx={{
                ml: 2,
                borderRadius: "20px",
                backgroundColor: "#000",
                "&:hover": { backgroundColor: "#333" },
              }}
            >
              Write
            </Button>

            <Avatar sx={{ ml: 2, bgcolor: "#1976d2" }}>A</Avatar>
          </Toolbar>
        </AppBar>

        {/* Tabs */}
        <Tabs value={0} sx={{ my: 2 }}>
          <Tab label="For You" />
          <Tab label="Following" />
          <Tab label="Featured" />
        </Tabs>

        {/* Blog Cards */}
        {blogs.map((blog) => (
          <Card
            key={blog.id}
            sx={{
              display: "flex",
              flexDirection: "row",
              my: 2,
              boxShadow: "none",
              borderBottom: "1px solid #e0e0e0",
            }}
          >
            {/* Content */}
            <CardContent sx={{ flex: 2 }}>
              <Typography
                variant="caption"
                color="textSecondary"
                sx={{ fontWeight: "bold" }}
              >
                {blog.category} • {blog.author}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1, fontWeight: "bold" }}>
                {blog.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {blog.description}
              </Typography>
              <CardActions sx={{ mt: 1, p: 0 }}>
                <Typography variant="caption" color="textSecondary">
                  {blog.time} • {blog.views} views • {blog.comments} comments
                </Typography>
                <IconButton>
                  <BookmarkBorderIcon fontSize="small" />
                </IconButton>
                <IconButton>
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </CardActions>
            </CardContent>

            {/* Image */}
            <CardMedia
              component="img"
              sx={{ width: 180, height: 120, borderRadius: "8px", m: 2 }}
              image={blog.image}
              alt={blog.title}
            />
          </Card>
        ))}
      </Box>

      {/* Right Sidebar */}
      <Box
        sx={{
          flex: 1,
          px: 3,
          borderLeft: "1px solid #e0e0e0",
          height: "100vh",
          position: "sticky",
          top: 0,
        }}
      >
        <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
          Staff Picks
        </Typography>
        <List>
          {staffPicks.map((pick, index) => (
            <ListItem key={index} sx={{ px: 0 }}>
              <ListItemText primary={pick} />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
          Recommended Topics
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {recommendedTopics.map((topic, index) => (
            <Chip
              key={index}
              label={topic}
              variant="outlined"
              sx={{
                borderRadius: "20px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default HomePage;
