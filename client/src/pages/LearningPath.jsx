import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Flame, Calendar, Play } from 'lucide-react';
import { coursesDatabase, studyPlans } from '../data/coursesDatabase';

const LearningPath = () => {
    const [selectedCareer, setSelectedCareer] = useState('Frontend Developer');
    const [completedCourses, setCompletedCourses] = useState([]);
    const [streak, setStreak] = useState(0);
    const [viewMode, setViewMode] = useState('courses'); // 'courses' or 'plan'

    useEffect(() => {
        // Load from localStorage
        const saved = localStorage.getItem('learningProgress');
        if (saved) {
            const data = JSON.parse(saved);
            setCompletedCourses(data.completedCourses || []);
            setStreak(data.streak || 0);
        }
    }, []);

    const toggleCourseCompletion = (courseTitle) => {
        const newCompleted = completedCourses.includes(courseTitle)
            ? completedCourses.filter(c => c !== courseTitle)
            : [...completedCourses, courseTitle];

        setCompletedCourses(newCompleted);

        // Save to localStorage
        localStorage.setItem('learningProgress', JSON.stringify({
            completedCourses: newCompleted,
            streak: completedCourses.length < newCompleted.length ? streak + 1 : streak
        }));

        if (completedCourses.length < newCompleted.length) {
            setStreak(prev => prev + 1);
        }
    };

    const careers = Object.keys(coursesDatabase);
    const courses = coursesDatabase[selectedCareer] || [];
    const progress = courses.length > 0 ? (completedCourses.filter(c =>
        courses.some(course => course.title === c)
    ).length / courses.length) * 100 : 0;

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '1200px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    <span className="text-gradient">Your Learning Path</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Curated courses and study plans to reach your career goals
                </p>
            </div>

            {/* Stats Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(79, 70, 229, 0.1))' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        {Math.round(progress)}%
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Progress</div>
                </div>

                <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(239, 68, 68, 0.1))' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Flame size={32} color="#F59E0B" />
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: '#F59E0B' }}>{streak}</span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Day Streak</div>
                </div>

                <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(14, 165, 233, 0.1))' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#10B981', marginBottom: '0.5rem' }}>
                        {completedCourses.length}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontWeight: '600' }}>Courses Completed</div>
                </div>
            </div>

            {/* Career Selection */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Select Your Career Path</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                    {careers.map(career => (
                        <button
                            key={career}
                            onClick={() => setSelectedCareer(career)}
                            className="btn"
                            style={{
                                background: selectedCareer === career ? 'var(--primary)' : 'var(--background)',
                                color: selectedCareer === career ? 'white' : 'var(--text-main)',
                                border: `2px solid ${selectedCareer === career ? 'var(--primary)' : 'var(--border)'}`,
                                padding: '0.75rem',
                                justifyContent: 'center',
                                fontSize: '0.9rem'
                            }}
                        >
                            {career}
                        </button>
                    ))}
                </div>
            </div>

            {/* View Mode Toggle */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
                <button
                    onClick={() => setViewMode('courses')}
                    className="btn"
                    style={{
                        background: viewMode === 'courses' ? 'var(--primary)' : 'var(--background)',
                        color: viewMode === 'courses' ? 'white' : 'var(--text-main)',
                        border: `2px solid ${viewMode === 'courses' ? 'var(--primary)' : 'var(--border)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <BookOpen size={20} />
                    Courses
                </button>
                <button
                    onClick={() => setViewMode('plan')}
                    className="btn"
                    style={{
                        background: viewMode === 'plan' ? 'var(--primary)' : 'var(--background)',
                        color: viewMode === 'plan' ? 'white' : 'var(--text-main)',
                        border: `2px solid ${viewMode === 'plan' ? 'var(--primary)' : 'var(--border)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Calendar size={20} />
                    Study Plan
                </button>
            </div>

            {viewMode === 'courses' ? (
                <>
                    {/* Progress Bar */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>Course Progress</span>
                            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{Math.round(progress)}%</span>
                        </div>
                        <div style={{ height: '1rem', background: 'var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                                borderRadius: '1rem',
                                transition: 'width 0.3s'
                            }}></div>
                        </div>
                    </div>

                    {/* Courses List */}
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {courses.map((course, index) => {
                            const isCompleted = completedCourses.includes(course.title);

                            return (
                                <div
                                    key={index}
                                    className="card"
                                    style={{
                                        borderLeft: `4px solid ${isCompleted ? '#10B981' : 'var(--primary)'}`,
                                        opacity: isCompleted ? 0.85 : 1
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                                <h3 style={{
                                                    fontSize: '1.25rem',
                                                    textDecoration: isCompleted ? 'line-through' : 'none',
                                                    color: isCompleted ? 'var(--text-muted)' : 'var(--text-main)'
                                                }}>
                                                    {course.title}
                                                </h3>
                                                {isCompleted && <CheckCircle2 size={24} color="#10B981" />}
                                            </div>
                                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    background: course.type === 'free' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                    color: course.type === 'free' ? '#10B981' : '#F59E0B',
                                                    borderRadius: '1rem',
                                                    fontSize: '0.85rem',
                                                    fontWeight: '600',
                                                    textTransform: 'uppercase'
                                                }}>
                                                    {course.type}
                                                </span>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    background: 'rgba(14, 165, 233, 0.1)',
                                                    color: 'var(--primary)',
                                                    borderRadius: '1rem',
                                                    fontSize: '0.85rem',
                                                    fontWeight: '600'
                                                }}>
                                                    {course.level}
                                                </span>
                                            </div>
                                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                                                <strong>Platform:</strong> {course.platform} | <strong>Duration:</strong> {course.duration} | <strong>Rating:</strong> ⭐ {course.rating}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => toggleCourseCompletion(course.title)}
                                            className="btn"
                                            style={{
                                                background: isCompleted ? '#10B981' : 'var(--background)',
                                                color: isCompleted ? 'white' : 'var(--text-main)',
                                                border: `2px solid ${isCompleted ? '#10B981' : 'var(--border)'}`,
                                                padding: '0.5rem 1rem',
                                                marginLeft: '1rem'
                                            }}
                                        >
                                            {isCompleted ? 'Completed ✓' : 'Mark Complete'}
                                        </button>
                                    </div>
                                    <a
                                        href={course.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                                    >
                                        <Play size={18} />
                                        Start Course
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                /* Study Plan View */
                <div style={{ display: 'grid', gap: '2rem' }}>
                    <div className="card">
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                            Daily Study Schedule
                        </h3>
                        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                            {Object.entries(studyPlans.daily).map(([level, plan]) => (
                                <div key={level} style={{
                                    padding: '1.5rem',
                                    background: 'var(--background)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', textTransform: 'capitalize', color: 'var(--secondary)' }}>
                                        {level} Level
                                    </h4>
                                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                                        {plan.map((item, idx) => (
                                            <li key={idx} style={{ marginBottom: '0.75rem', lineHeight: '1.6' }}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
                            Weekly Structure
                        </h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {studyPlans.weekly.structure.map((day, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        padding: '1rem',
                                        background: 'var(--background)',
                                        border: '1px solid var(--border)',
                                        borderLeft: '4px solid var(--primary)',
                                        borderRadius: 'var(--radius-sm)'
                                    }}
                                >
                                    {day}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card" style={{ background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.05), rgba(79, 70, 229, 0.05))' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>💡 Learning Tips</h3>
                        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                            <li>Consistency beats intensity - study every day, even if just 30 minutes</li>
                            <li>Build projects while learning - apply concepts immediately</li>
                            <li>Join communities (Discord, Reddit) for support and networking</li>
                            <li>Don't skip fundamentals - they are the foundation of everything</li>
                            <li>Take breaks - Pomodoro technique (25 min work, 5 min break) works well</li>
                            <li>Review and revise regularly to reinforce learning</li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LearningPath;
