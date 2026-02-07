import { useState } from 'react';
import { CheckCircle, TrendingUp, DollarSign, Briefcase } from 'lucide-react';
import { careerQuizQuestions, calculateQuizResults } from '../data/quizQuestions';
import { careersData } from '../data/careersData';

const CareerQuiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);

    const handleAnswer = (optionIndex) => {
        const newAnswers = [...answers, optionIndex];
        setAnswers(newAnswers);

        if (currentQuestion < careerQuizQuestions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowResults(true);
        }
    };

    const question = careerQuizQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / careerQuizQuestions.length) * 100;

    const getResults = () => {
        if (!showResults) return null;
        return calculateQuizResults(answers);
    };

    const results = getResults();

    if (showResults && results) {
        return (
            <div className="container" style={{ padding: '4rem 0', maxWidth: '1000px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        <span className="text-gradient">Your Career Matches</span>
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        Based on your responses, here are your top career recommendations
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    {results.map((result, index) => {
                        const career = careersData[result.career];
                        if (!career) return null;

                        return (
                            <div
                                key={result.career}
                                className="card"
                                style={{
                                    border: index === 0 ? '2px solid var(--primary)' : '1px solid var(--border)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {index === 0 && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'var(--primary)',
                                        color: 'white',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '2rem',
                                        fontSize: '0.85rem',
                                        fontWeight: '600'
                                    }}>
                                        🏆 Best Match
                                    </div>
                                )}

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: `linear-gradient(135deg, var(--primary), var(--secondary))`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        fontWeight: '700'
                                    }}>
                                        #{index + 1}
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>{result.career}</h2>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>
                                                Match Score: {result.score} points
                                            </span>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                background: career.difficulty === 'High' ? 'rgba(239, 68, 68, 0.1)' :
                                                    career.difficulty === 'Medium' || career.difficulty === 'Medium-High' ? 'rgba(245, 158, 11, 0.1)' :
                                                        'rgba(16, 185, 129, 0.1)',
                                                color: career.difficulty === 'High' ? '#EF4444' :
                                                    career.difficulty === 'Medium' || career.difficulty === 'Medium-High' ? '#F59E0B' :
                                                        '#10B981',
                                                borderRadius: 'var(--radius-sm)',
                                                fontSize: '0.85rem',
                                                fontWeight: '600'
                                            }}>
                                                {career.difficulty} Difficulty
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                    {career.description}
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ padding: '1rem', background: 'rgba(14, 165, 233, 0.1)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <DollarSign size={20} color="var(--primary)" />
                                            <span style={{ fontWeight: '600', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Salary in India</span>
                                        </div>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '700', color: 'var(--primary)' }}>
                                            {career.salary.india.currency}{(career.salary.india.min / 100000).toFixed(1)} - {(career.salary.india.max / 100000).toFixed(1)} LPA
                                        </div>
                                    </div>

                                    <div style={{ padding: '1rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <DollarSign size={20} color="var(--secondary)" />
                                            <span style={{ fontWeight: '600', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Global Salary</span>
                                        </div>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '700', color: 'var(--secondary)' }}>
                                            {career.salary.global.currency}{(career.salary.global.min / 1000).toFixed(0)}K - {(career.salary.global.max / 1000).toFixed(0)}K
                                        </div>
                                    </div>

                                    <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <TrendingUp size={20} color="#10B981" />
                                            <span style={{ fontWeight: '600', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Growth Potential</span>
                                        </div>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#10B981' }}>
                                            {career.growth}
                                        </div>
                                    </div>

                                    <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: 'var(--radius-md)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <Briefcase size={20} color="#F59E0B" />
                                            <span style={{ fontWeight: '600', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Demand</span>
                                        </div>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '700', color: '#F59E0B' }}>
                                            {career.demand}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '600' }}>Why This Career Fits You</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                        <div>
                                            <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--primary)' }}>Key Skills Needed</p>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                                {career.keySkills.slice(0, 4).map(skill => (
                                                    <span key={skill} style={{
                                                        padding: '0.25rem 0.75rem',
                                                        background: 'var(--background)',
                                                        border: '1px solid var(--border)',
                                                        borderRadius: '1rem',
                                                        fontSize: '0.85rem'
                                                    }}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--secondary)' }}>Career Path</p>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                                {career.careerPath[0]}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <button
                        onClick={() => {
                            setShowResults(false);
                            setAnswers([]);
                            setCurrentQuestion(0);
                        }}
                        className="btn btn-primary"
                        style={{ marginRight: '1rem' }}
                    >
                        Retake Quiz
                    </button>
                    <button
                        onClick={() => window.location.href = '/skill-gap'}
                        className="btn"
                        style={{ background: 'var(--background)', border: '1px solid var(--border)' }}
                    >
                        Analyze Skill Gap
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>
                        Question {currentQuestion + 1} of {careerQuizQuestions.length}
                    </span>
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{Math.round(progress)}%</span>
                </div>
                <div style={{ height: '0.75rem', background: 'var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
                    <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                        transition: 'width 0.3s ease',
                        borderRadius: '1rem'
                    }}></div>
                </div>
            </div>

            <div className="card">
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    background: 'rgba(14, 165, 233, 0.1)',
                    borderRadius: '2rem',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--primary)',
                    marginBottom: '1.5rem'
                }}>
                    {question.category.toUpperCase()}
                </div>

                <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: '1.4' }}>{question.question}</h2>

                <div style={{ display: 'grid', gap: '1rem' }}>
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            className="btn"
                            style={{
                                justifyContent: 'flex-start',
                                background: 'var(--background)',
                                border: '2px solid var(--border)',
                                color: 'var(--text-main)',
                                textAlign: 'left',
                                padding: '1.25rem',
                                fontSize: '1rem',
                                lineHeight: '1.5'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--primary)';
                                e.currentTarget.style.background = 'rgba(14, 165, 233, 0.05)';
                                e.currentTarget.style.transform = 'translateX(4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'var(--border)';
                                e.currentTarget.style.background = 'var(--background)';
                                e.currentTarget.style.transform = 'translateX(0)';
                            }}
                        >
                            <span style={{ marginRight: '1rem', opacity: 0.5 }}>{String.fromCharCode(65 + index)}.</span>
                            {option.text}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CareerQuiz;
