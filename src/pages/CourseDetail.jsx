import React, { useState } from 'react';
import {
    Box,
    Grid,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Tabs,
    Tab,
    TextField,
    Button,
    Avatar,
    IconButton
} from '@mui/material';
import {
    Play,
    CheckCircle,
    FileText,
    MessageSquare,
    Share2,
    Plus,
    Send
} from 'lucide-react';
import { useParams } from 'react-router-dom';

const CourseDetail = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState(0);
    const [activeLesson, setActiveLesson] = useState(0);
    const [noteText, setNoteText] = useState('');
    const [notes, setNotes] = useState([
        { id: 1, text: 'This part about useEffect is really important for the project.', time: '02:45' },
        { id: 2, text: 'Remember to check the documentation for React 19 changes.', time: '10:20' }
    ]);

    const lessons = [
        { title: 'Introduction to React 19', duration: '5:20', completed: true },
        { title: 'New Hook: useActionState', duration: '12:45', completed: true },
        { title: 'Understanding Server Components', duration: '15:10', completed: false },
        { title: 'The new useTransition API', duration: '08:30', completed: false },
        { title: 'Optimizing with React Compiler', duration: '10:15', completed: false },
    ];

    const handleAddNote = () => {
        if (!noteText.trim()) return;
        setNotes([...notes, { id: Date.now(), text: noteText, time: '12:30' }]);
        setNoteText('');
    };

    return (
        <Box>
            <Grid container spacing={3}>
                {/* Main Content: Video Player and Tabs */}
                <Grid item xs={12} lg={8}>
                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: 4,
                            overflow: 'hidden',
                            aspectRatio: '16/9',
                            bgcolor: 'black',
                            position: 'relative',
                            mb: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <Box sx={{ textAlign: 'center' }}>
                            <IconButton sx={{ bgcolor: 'rgba(99, 102, 241, 0.2)', color: 'primary.main', p: 3, '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.4)' } }}>
                                <Play size={48} fill="currentColor" />
                            </IconButton>
                            <Typography variant="body1" sx={{ color: 'white', mt: 2, opacity: 0.8 }}>Video Player Placeholder for {lessons[activeLesson].title}</Typography>
                        </Box>
                    </Paper>

                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>{lessons[activeLesson].title}</Typography>
                        <Typography variant="body2" color="text.secondary">Lesson {activeLesson + 1} of {lessons.length} • Released Jan 2024</Typography>
                    </Box>

                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                        <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} textColor="primary" indicatorColor="primary">
                            <Tab label="Overview" icon={<FileText size={18} />} iconPosition="start" />
                            <Tab label="Notes" icon={<Plus size={18} />} iconPosition="start" />
                            <Tab label="Discussions" icon={<MessageSquare size={18} />} iconPosition="start" />
                        </Tabs>
                    </Box>

                    {activeTab === 0 && (
                        <Box>
                            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
                                In this lesson, we dive deep into {lessons[activeLesson].title}. You will learn about the latest features and how to implement them in your modern React applications.
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, mt: 3 }}>What you'll learn</Typography>
                            <List sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                                {['React 19 Core Concepts', 'Efficient State Management', 'Performance Optimization', 'Best Practices'].map((item, i) => (
                                    <ListItem key={i} sx={{ p: 0 }}>
                                        <ListItemIcon sx={{ minWidth: 28, color: 'success.main' }}><CheckCircle size={16} /></ListItemIcon>
                                        <ListItemText primary={item} />
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    )}

                    {activeTab === 1 && (
                        <Box>
                            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                                <TextField
                                    fullWidth
                                    placeholder="Take a note at 12:30..."
                                    size="small"
                                    value={noteText}
                                    onChange={(e) => setNoteText(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddNote()}
                                />
                                <Button variant="contained" onClick={handleAddNote}>Add Note</Button>
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {notes.map((note) => (
                                    <Paper key={note.id} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: 'background.default' }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                            <Chip label={note.time} size="small" variant="outlined" color="primary" />
                                            <Typography variant="caption" color="text.secondary">2 hours ago</Typography>
                                        </Box>
                                        <Typography variant="body2">{note.text}</Typography>
                                    </Paper>
                                ))}
                            </Box>
                        </Box>
                    )}

                    {activeTab === 2 && (
                        <Box sx={{ textAlign: 'center', py: 5 }}>
                            <Typography variant="body1" color="text.secondary">No discussions yet. Be the first to start one!</Typography>
                        </Box>
                    )}
                </Grid>

                {/* Sidebar: Course Content */}
                <Grid item xs={12} lg={4}>
                    <Paper sx={{ borderRadius: 4, overflow: 'hidden' }}>
                        <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>Course Content</Typography>
                            <Typography variant="caption" color="text.secondary">50% Completed (2/4 lessons)</Typography>
                        </Box>
                        <Divider />
                        <List disablePadding>
                            {lessons.map((lesson, index) => (
                                <ListItem key={index} disablePadding>
                                    <ListItemButton
                                        onClick={() => setActiveLesson(index)}
                                        selected={activeLesson === index}
                                        sx={{
                                            py: 2,
                                            borderLeft: activeLesson === index ? '4px solid' : '4px solid transparent',
                                            borderColor: 'primary.main'
                                        }}
                                    >
                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                            {lesson.completed ? (
                                                <CheckCircle size={18} className="text-green-500" />
                                            ) : (
                                                <Play size={18} className={activeLesson === index ? 'text-indigo-500' : 'text-gray-400'} />
                                            )}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={lesson.title}
                                            secondary={lesson.duration}
                                            primaryTypographyProps={{
                                                variant: 'body2',
                                                fontWeight: activeLesson === index ? 700 : 500,
                                                color: activeLesson === index ? 'primary.main' : 'text.primary'
                                            }}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Paper>

                    <Paper sx={{ mt: 3, p: 3, borderRadius: 4, bgcolor: 'primary.main', color: 'white' }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Need Help?</Typography>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>Join our discord community to get help from instructors and fellow students.</Typography>
                        <Button variant="contained" sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }} fullWidth>
                            Join Discord
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default CourseDetail;
