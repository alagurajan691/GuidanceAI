import { useState } from 'react';
import { questions } from '../data/questions';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Assessment = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const navigate = useNavigate();

    const handleAnswer = (type) => {
        const newAnswers = [...answers, type];
        setAnswers(newAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            calculateResult(newAnswers);
        }
    };

    const calculateResult = (finalAnswers) => {
        // Simple frequency count
        const counts = finalAnswers.reduce((acc, type) => {
            acc[type] = (acc[type] || 0) + 1;
            return acc;
        }, {});

        const result = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

        // Save to local storage (mock backend)
        localStorage.setItem('assessmentResult', result);
        setShowResult(true);
    };

    if (showResult) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
                    <CheckCircle size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Assessment Complete!</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Based on your answers, we have analyzed your profile.
                    </p>
                    <button onClick={() => navigate('/roadmap')} className="btn btn-primary">
                        View Your Career Roadmap <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </div>
            </div>
        );
    }

    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Question {currentQuestion + 1} of {questions.length}</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{Math.round(progress)}%</span>
                </div>
                <div style={{ height: '0.5rem', background: 'var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress}%`, background: 'var(--primary)', transition: 'width 0.3s ease' }}></div>
                </div>
            </div>

            <div className="card">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{question.question}</h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(option.type)}
                            className="btn"
                            style={{
                                justifyContent: 'flex-start',
                                background: 'var(--background)',
                                border: '1px solid var(--border)',
                                color: 'var(--text-main)',
                                textAlign: 'left'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--primary)';
                                e.currentTarget.style.background = '#EEF2FF'; // Light indigo
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'var(--border)';
                                e.currentTarget.style.background = 'var(--background)';
                            }}
                        >
                            {option.text}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Assessment;
