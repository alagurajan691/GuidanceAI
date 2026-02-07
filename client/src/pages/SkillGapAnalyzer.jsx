import { useState } from 'react';
import { Search, TrendingUp, BookOpen, Target } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { roleSkills, skillsDatabase, learningResources } from '../data/skillsDatabase';

const SkillGapAnalyzer = () => {
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [targetRole, setTargetRole] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showResults, setShowResults] = useState(false);

    // Get all unique skills
    const allSkills = [...new Set([
        ...skillsDatabase.technical,
        ...skillsDatabase.soft,
        ...skillsDatabase.business,
        ...skillsDatabase.design
    ])];

    // Filter skills based on search
    const filteredSkills = allSkills.filter(skill =>
        skill.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedSkills.includes(skill)
    );

    const handleSkillToggle = (skill) => {
        setSelectedSkills(prev =>
            prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
        );
    };

    const analyzeGap = () => {
        if (targetRole && selectedSkills.length > 0) {
            setShowResults(true);
        }
    };

    const getAnalysis = () => {
        if (!targetRole || !roleSkills[targetRole]) return null;

        const required = roleSkills[targetRole].required || [];
        const recommended = roleSkills[targetRole].recommended || [];
        const optional = roleSkills[targetRole].optional || [];

        const hasRequired = required.filter(skill => selectedSkills.includes(skill));
        const missingRequired = required.filter(skill => !selectedSkills.includes(skill));
        const hasRecommended = recommended.filter(skill => selectedSkills.includes(skill));
        const missingRecommended = recommended.filter(skill => !selectedSkills.includes(skill));
        const hasOptional = optional.filter(skill => selectedSkills.includes(skill));

        const totalRequired = required.length;
        const totalRecommended = recommended.length;
        const score = ((hasRequired.length / totalRequired) * 60 +
            (hasRecommended.length / totalRecommended) * 30 +
            (hasOptional.length / optional.length) * 10);

        return {
            hasRequired,
            missingRequired,
            hasRecommended,
            missingRecommended,
            hasOptional,
            score: Math.round(score)
        };
    };

    const analysis = showResults ? getAnalysis() : null;

    // Prepare radar chart data
    const getRadarData = () => {
        if (!analysis) return [];

        const categories = [
            { category: 'Required Skills', user: (analysis.hasRequired.length / roleSkills[targetRole].required.length) * 100, target: 100 },
            { category: 'Recommended', user: (analysis.hasRecommended.length / (roleSkills[targetRole].recommended?.length || 1)) * 100, target: 100 },
            { category: 'Optional', user: (analysis.hasOptional.length / (roleSkills[targetRole].optional?.length || 1)) * 100, target: 50 }
        ];

        return categories;
    };

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '1200px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    <span className="text-gradient">Skill Gap Analyzer</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Discover what skills you need to reach your dream role
                </p>
            </div>

            {!showResults ? (
                <>
                    {/* Target Role Selection */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <Target size={24} color="var(--primary)" />
                            <h2 style={{ fontSize: '1.5rem' }}>Select Your Target Role</h2>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                            {Object.keys(roleSkills).map(role => (
                                <button
                                    key={role}
                                    onClick={() => setTargetRole(role)}
                                    className="btn"
                                    style={{
                                        background: targetRole === role ? 'var(--primary)' : 'var(--background)',
                                        color: targetRole === role ? 'white' : 'var(--text-main)',
                                        border: `2px solid ${targetRole === role ? 'var(--primary)' : 'var(--border)'}`,
                                        padding: '1rem',
                                        justifyContent: 'center'
                                    }}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Skills Input */}
                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <Search size={24} color="var(--secondary)" />
                            <h2 style={{ fontSize: '1.5rem' }}>Select Your Current Skills</h2>
                        </div>

                        <input
                            type="text"
                            placeholder="Search skills..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid var(--border)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '1rem',
                                marginBottom: '1rem'
                            }}
                        />

                        {/* Selected Skills */}
                        {selectedSkills.length > 0 && (
                            <div style={{ marginBottom: '1.5rem' }}>
                                <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                    Selected Skills ({selectedSkills.length})
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {selectedSkills.map(skill => (
                                        <span
                                            key={skill}
                                            onClick={() => handleSkillToggle(skill)}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                background: 'var(--primary)',
                                                color: 'white',
                                                borderRadius: '2rem',
                                                cursor: 'pointer',
                                                fontSize: '0.9rem',
                                                fontWeight: '500'
                                            }}
                                        >
                                            {skill} ×
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Available Skills */}
                        <div>
                            <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                Available Skills
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxHeight: '300px', overflowY: 'auto', padding: '0.5rem' }}>
                                {filteredSkills.slice(0, 50).map(skill => (
                                    <span
                                        key={skill}
                                        onClick={() => handleSkillToggle(skill)}
                                        style={{
                                            padding: '0.5rem 1rem',
                                            background: 'var(--background)',
                                            border: '1px solid var(--border)',
                                            borderRadius: '2rem',
                                            cursor: 'pointer',
                                            fontSize: '0.9rem',
                                            transition: 'all 0.2s'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--primary)';
                                            e.currentTarget.style.background = '#EEF2FF';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border)';
                                            e.currentTarget.style.background = 'var(--background)';
                                        }}
                                    >
                                        + {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={analyzeGap}
                            disabled={!targetRole || selectedSkills.length === 0}
                            className="btn btn-primary"
                            style={{ marginTop: '2rem', width: '100%' }}
                        >
                            Analyze Skill Gap
                        </button>
                    </div>
                </>
            ) : (
                <>
                    {/* Results */}
                    <div className="card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(79, 70, 229, 0.1))' }}>
                        <div style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Your Match Score</h2>
                            <div style={{ fontSize: '4rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                {analysis.score}%
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                                for {targetRole}
                            </p>
                        </div>
                    </div>

                    {/* Radar Chart */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Skills Analysis</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <RadarChart data={getRadarData()}>
                                <PolarGrid stroke="var(--border)" />
                                <PolarAngleAxis dataKey="category" tick={{ fill: 'var(--text-main)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'var(--text-muted)' }} />
                                <Radar name="Your Skills" dataKey="user" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.6} />
                                <Radar name="Target" dataKey="target" stroke="var(--secondary)" fill="var(--secondary)" fillOpacity={0.3} />
                                <Legend />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Skills Breakdown */}
                    <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        {/* Has Required */}
                        <div className="card" style={{ borderLeft: '4px solid #10B981' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#10B981' }}>✓ Required Skills You Have</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.hasRequired.map(skill => (
                                    <div key={skill} style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-sm)' }}>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Missing Required */}
                        <div className="card" style={{ borderLeft: '4px solid #EF4444' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#EF4444' }}>✗ Required Skills Missing</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.missingRequired.map(skill => (
                                    <div key={skill} style={{ padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 'var(--radius-sm)' }}>
                                        <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{skill}</div>
                                        {learningResources[skill] && (
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                                <a href={learningResources[skill][0].url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
                                                    → {learningResources[skill][0].title}
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Missing Recommended */}
                        <div className="card" style={{ borderLeft: '4px solid #F59E0B' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#F59E0B' }}>⚡ Recommended Skills</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.missingRecommended.slice(0, 5).map(skill => (
                                    <div key={skill} style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: 'var(--radius-sm)' }}>
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <button
                            onClick={() => {
                                setShowResults(false);
                                setSelectedSkills([]);
                                setTargetRole('');
                            }}
                            className="btn btn-primary"
                        >
                            Start New Analysis
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default SkillGapAnalyzer;
