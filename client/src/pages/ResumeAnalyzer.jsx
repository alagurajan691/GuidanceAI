import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileText, Upload, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

const ResumeAnalyzer = () => {
    const [file, setFile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'application/pdf': ['.pdf'],
            'application/msword': ['.doc'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'text/plain': ['.txt']
        },
        maxFiles: 1,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                setFile(acceptedFiles[0]);
                analyzeResume(acceptedFiles[0]);
            }
        }
    });

    const analyzeResume = (file) => {
        setAnalyzing(true);

        // Simulate AI analysis (in production, this would call an AI API)
        setTimeout(() => {
            const mockAnalysis = {
                atsScore: Math.floor(Math.random() * 30) + 60, // 60-90
                keywords: {
                    found: ['JavaScript', 'React', 'Node.js', 'Git', 'Agile'],
                    missing: ['TypeScript', 'Docker', 'CI/CD', 'Cloud Services', 'Testing'],
                    recommended: ['Next.js', 'GraphQL', 'MongoDB']
                },
                sections: {
                    hasContactInfo: true,
                    hasSummary: Math.random() > 0.3,
                    hasExperience: true,
                    hasEducation: true,
                    hasSkills: true,
                    hasProjects: Math.random() > 0.5
                },
                improvements: [
                    {
                        category: 'Format',
                        severity: 'medium',
                        suggestion: 'Use consistent bullet points throughout the resume',
                        impact: '+5 points'
                    },
                    {
                        category: 'Keywords',
                        severity: 'high',
                        suggestion: 'Add industry-specific keywords like TypeScript, Docker, CI/CD',
                        impact: '+10 points'
                    },
                    {
                        category: 'Content',
                        severity: 'medium',
                        suggestion: 'Quantify achievements with metrics (e.g., "Improved performance by 40%")',
                        impact: '+8 points'
                    },
                    {
                        category: 'Structure',
                        severity: 'low',
                        suggestion: 'Add a projects section to showcase practical work',
                        impact: '+3 points'
                    },
                    {
                        category: 'Length',
                        severity: 'low',
                        suggestion: 'Keep resume to 1-2 pages for optimal ATS parsing',
                        impact: '+2 points'
                    }
                ],
                strengths: [
                    'Clear work experience section with relevant roles',
                    'Good use of action verbs (e.g., "Developed", "Implemented")',
                    'Education credentials clearly stated'
                ]
            };

            setAnalysis(mockAnalysis);
            setAnalyzing(false);
        }, 2000);
    };

    const getScoreColor = (score) => {
        if (score >= 80) return '#10B981';
        if (score >= 60) return '#F59E0B';
        return '#EF4444';
    };

    const getScoreLabel = (score) => {
        if (score >= 80) return 'Excellent';
        if (score >= 60) return 'Good';
        return 'Needs Improvement';
    };

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '1000px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    <span className="text-gradient">Resume Analyzer</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Get instant ATS score and improvement suggestions for your resume
                </p>
            </div>

            {!file ? (
                <div className="card">
                    <div
                        {...getRootProps()}
                        style={{
                            border: `2px dashed ${isDragActive ? 'var(--primary)' : 'var(--border)'}`,
                            borderRadius: 'var(--radius-lg)',
                            padding: '4rem 2rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            background: isDragActive ? 'rgba(14, 165, 233, 0.05)' : 'var(--background)',
                            transition: 'all 0.3s'
                        }}
                    >
                        <input {...getInputProps()} />
                        <Upload size={64} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                            {isDragActive ? 'Drop your resume here' : 'Upload Your Resume'}
                        </h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Drag and drop or click to select
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Supports PDF, DOC, DOCX, and TXT files
                        </p>
                    </div>
                </div>
            ) : !analyzing && !analysis ? (
                <div className="card">
                    <p>Uploading...</p>
                </div>
            ) : analyzing ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        border: '4px solid var(--border)',
                        borderTop: '4px solid var(--primary)',
                        borderRadius: '50%',
                        margin: '0 auto 1.5rem',
                        animation: 'spin 1s linear infinite'
                    }}></div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Analyzing Your Resume...</h3>
                    <p style={{ color: 'var(--text-muted)' }}>This will take just a moment</p>
                    <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
                </div>
            ) : analysis && (
                <>
                    {/* ATS Score */}
                    <div className="card" style={{
                        marginBottom: '2rem',
                        background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(79, 70, 229, 0.1))',
                        border: `2px solid ${getScoreColor(analysis.atsScore)}`
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your ATS Score</h2>
                            <div style={{
                                fontSize: '5rem',
                                fontWeight: '700',
                                color: getScoreColor(analysis.atsScore),
                                marginBottom: '0.5rem',
                                lineHeight: 1
                            }}>
                                {analysis.atsScore}
                                <span style={{ fontSize: '2rem' }}>/100</span>
                            </div>
                            <p style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                color: getScoreColor(analysis.atsScore),
                                marginBottom: '0.5rem'
                            }}>
                                {getScoreLabel(analysis.atsScore)}
                            </p>
                            <p style={{ color: 'var(--text-muted)' }}>
                                Your resume is {analysis.atsScore >= 70 ? 'likely' : 'less likely'} to pass ATS screening
                            </p>
                        </div>
                    </div>

                    {/* Keywords Analysis */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Keywords Analysis</h3>
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <CheckCircle size={20} color="#10B981" />
                                    <h4 style={{ fontSize: '1.1rem', color: '#10B981' }}>Found Keywords</h4>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {analysis.keywords.found.map(keyword => (
                                        <span key={keyword} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(16, 185, 129, 0.1)',
                                            color: '#10B981',
                                            borderRadius: '2rem',
                                            fontSize: '0.9rem',
                                            fontWeight: '500'
                                        }}>
                                            ✓ {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <AlertCircle size={20} color="#EF4444" />
                                    <h4 style={{ fontSize: '1.1rem', color: '#EF4444' }}>Missing Keywords (Add These!)</h4>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {analysis.keywords.missing.map(keyword => (
                                        <span key={keyword} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            color: '#EF4444',
                                            borderRadius: '2rem',
                                            fontSize: '0.9rem',
                                            fontWeight: '500'
                                        }}>
                                            + {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <TrendingUp size={20} color="#F59E0B" />
                                    <h4 style={{ fontSize: '1.1rem', color: '#F59E0B' }}>Recommended Keywords</h4>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {analysis.keywords.recommended.map(keyword => (
                                        <span key={keyword} style={{
                                            padding: '0.5rem 1rem',
                                            background: 'rgba(245, 158, 11, 0.1)',
                                            color: '#F59E0B',
                                            borderRadius: '2rem',
                                            fontSize: '0.9rem',
                                            fontWeight: '500'
                                        }}>
                                            ⚡ {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Improvements */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Improvement Suggestions</h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {analysis.improvements.map((improvement, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: '1.25rem',
                                        background: 'var(--background)',
                                        border: `1px solid ${improvement.severity === 'high' ? '#EF4444' :
                                                improvement.severity === 'medium' ? '#F59E0B' : '#6B7280'
                                            }`,
                                        borderLeft: `4px solid ${improvement.severity === 'high' ? '#EF4444' :
                                                improvement.severity === 'medium' ? '#F59E0B' : '#6B7280'
                                            }`,
                                        borderRadius: 'var(--radius-md)'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                        <div>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                background: improvement.severity === 'high' ? 'rgba(239, 68, 68, 0.1)' :
                                                    improvement.severity === 'medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                                                color: improvement.severity === 'high' ? '#EF4444' :
                                                    improvement.severity === 'medium' ? '#F59E0B' : '#6B7280',
                                                borderRadius: 'var(--radius-sm)',
                                                fontSize: '0.75rem',
                                                fontWeight: '600',
                                                textTransform: 'uppercase'
                                            }}>
                                                {improvement.category}
                                            </span>
                                        </div>
                                        <span style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem' }}>
                                            {improvement.impact}
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>
                                        {improvement.suggestion}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Strengths */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#10B981' }}>✓ Strengths</h3>
                        <div style={{ display: 'grid', gap: '0.75rem' }}>
                            {analysis.strengths.map((strength, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: '1rem',
                                        background: 'rgba(16, 185, 129, 0.05)',
                                        borderLeft: '3px solid #10B981',
                                        borderRadius: 'var(--radius-sm)'
                                    }}
                                >
                                    {strength}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button
                            onClick={() => {
                                setFile(null);
                                setAnalysis(null);
                            }}
                            className="btn btn-primary"
                        >
                            Analyze Another Resume
                        </button>
                        <button
                            onClick={() => {
                                // In production, generate a detailed PDF report
                                alert('Download feature would generate a PDF report with all suggestions');
                            }}
                            className="btn"
                            style={{ background: 'var(--background)', border: '1px solid var(--border)' }}
                        >
                            Download Report
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ResumeAnalyzer;
