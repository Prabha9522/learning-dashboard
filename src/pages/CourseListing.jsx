import React from 'react';
import { Grid, Card, CardContent, CardMedia, Typography, Box, LinearProgress, Chip, Button } from '@mui/material';
import { PlayCircle, Clock, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const courses = [
    {
        id: 1,
        title: 'Modern Web Development with React 19',
        instructor: 'Alex Rivera',
        progress: 65,
        lessons: 24,
        duration: '12h 30m',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
        category: 'Development'
    },
    {
        id: 2,
        title: 'UI/UX Design Masterclass',
        instructor: 'Sarah Jenkins',
        progress: 30,
        lessons: 18,
        duration: '8h 45m',
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a563ee4c?auto=format&fit=crop&q=80&w=800',
        category: 'Design'
    },
    {
        id: 3,
        title: 'Data Science Fundamentals',
        instructor: 'Dr. Michael Chen',
        progress: 10,
        lessons: 32,
        duration: '20h 15m',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
        category: 'Data Science'
    },
    {
        id: 4,
        title: 'Fullstack Next.js 15 Deep Dive',
        instructor: 'Jordan Smith',
        progress: 0,
        lessons: 15,
        duration: '6h 20m',
        image: 'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&q=80&w=800',
        category: 'Development'
    }
];

const CourseListing = () => {
    const navigate = useNavigate();

    return (
        <Box>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Welcome back, Alex!</Typography>
                    <Typography variant="body1" color="text.secondary">You have completed 65% of your current course. Keep it up!</Typography>
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                    <Button variant="contained" startIcon={<PlayCircle size={18} />}>Continue Learning</Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                {courses.map((course) => (
                    <Grid item xs={12} sm={6} lg={4} key={course.id}>
                        <Card
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                borderRadius: 4,
                                overflow: 'hidden',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 24px -10px rgba(0,0,0,0.1)'
                                },
                                cursor: 'pointer'
                            }}
                            onClick={() => navigate(`/course/${course.id}`)}
                        >
                            <Box sx={{ position: 'relative' }}>
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={course.image}
                                    alt={course.title}
                                />
                                <Chip
                                    label={course.category}
                                    size="small"
                                    sx={{
                                        position: 'absolute',
                                        top: 12,
                                        right: 12,
                                        bgcolor: 'rgba(255,255,255,0.9)',
                                        color: 'black',
                                        fontWeight: 600,
                                        backdropFilter: 'blur(4px)'
                                    }}
                                />
                            </Box>
                            <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 700, lineHeight: 1.3, mb: 1 }}>
                                    {course.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                    {course.instructor}
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        <BookOpen size={14} className="text-gray-400" />
                                        <Typography variant="caption" color="text.secondary">{course.lessons} Lessons</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        <Clock size={14} className="text-gray-400" />
                                        <Typography variant="caption" color="text.secondary">{course.duration}</Typography>
                                    </Box>
                                </Box>

                                <Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>Progress</Typography>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{course.progress}%</Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={course.progress}
                                        sx={{
                                            height: 6,
                                            borderRadius: 3,
                                            bgcolor: 'rgba(0,0,0,0.05)',
                                            '& .MuiLinearProgress-bar': {
                                                borderRadius: 3
                                            }
                                        }}
                                    />
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default CourseListing;
