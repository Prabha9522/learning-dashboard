import React from 'react';
import {
    Box,
    Grid,
    Typography,
    Paper,
    Card,
    CardContent,
    useTheme
} from '@mui/material';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from 'recharts';
import { TrendingUp, Clock, BookOpen, Award } from 'lucide-react';

const stats = [
    { title: 'Courses in Progress', value: '4', icon: <BookOpen size={24} />, color: '#6366f1' },
    { title: 'Total Hours Spent', value: '48.5h', icon: <Clock size={24} />, color: '#ec4899' },
    { title: 'Average Score', value: '92%', icon: <Award size={24} />, color: '#10b981' },
    { title: 'Learning Streak', value: '12 Days', icon: <TrendingUp size={24} />, color: '#f59e0b' },
];

const weeklyData = [
    { name: 'Mon', hours: 2.5 },
    { name: 'Tue', hours: 4.0 },
    { name: 'Wed', hours: 1.5 },
    { name: 'Thu', hours: 5.2 },
    { name: 'Fri', hours: 3.8 },
    { name: 'Sat', hours: 6.0 },
    { name: 'Sun', hours: 2.0 },
];

const progressData = [
    { name: 'Week 1', progress: 10 },
    { name: 'Week 2', progress: 25 },
    { name: 'Week 3', progress: 45 },
    { name: 'Week 4', progress: 65 },
    { name: 'Week 5', progress: 80 },
    { name: 'Week 6', progress: 95 },
];

const ProgressTracking = () => {
    const theme = useTheme();

    return (
        <Box>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Your Progress</Typography>
                <Typography variant="body1" color="text.secondary">Detailed analytics of your learning journey.</Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card sx={{ borderRadius: 4, height: '100%' }}>
                            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box
                                    sx={{
                                        p: 1.5,
                                        borderRadius: 3,
                                        bgcolor: `${stat.color}15`,
                                        color: stat.color,
                                        display: 'flex'
                                    }}
                                >
                                    {stat.icon}
                                </Box>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{stat.title}</Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 800 }}>{stat.value}</Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3}>
                {/* Weekly Activity Chart */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 4, borderRadius: 4, height: 400 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 4 }}>Weekly Study Hours</Typography>
                        <ResponsiveContainer width="100%" height="80%">
                            <BarChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: theme.palette.text.secondary }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: theme.palette.text.secondary }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                        backgroundColor: theme.palette.background.paper
                                    }}
                                />
                                <Bar
                                    dataKey="hours"
                                    fill={theme.palette.primary.main}
                                    radius={[6, 6, 0, 0]}
                                    barSize={40}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Learning Curve Chart */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 4, borderRadius: 4, height: 400 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 4 }}>Learning Curve</Typography>
                        <ResponsiveContainer width="100%" height="80%">
                            <AreaChart data={progressData}>
                                <defs>
                                    <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="name"
                                    hide
                                />
                                <YAxis
                                    hide
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                                        backgroundColor: theme.palette.background.paper
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="progress"
                                    stroke={theme.palette.primary.main}
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorProgress)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                        <Box sx={{ mt: 2, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">Overall Progress</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 800 }}>82%</Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProgressTracking;
