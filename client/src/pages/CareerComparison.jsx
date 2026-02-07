import { useState } from 'react';
import { ArrowRight, BarChart3, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { careersData } from '../data/careersData';

const CareerComparison = () => {
    const [selectedCareers, setSelectedCareers] = useState([]);

    const availableCareers = Object.keys(careersData);

    const toggleCareer = (career) => {
        if (selectedCareers.includes(career)) {
            setSelectedCareers(selectedCareers.filter(c => c !== career));
        } else if (selectedCareers.length < 3) {
            setSelectedCareers([...selectedCareers, career]);
        }
    };

    const getSalaryData = () => {
        return selectedCareers.map(career => ({
            name: career.split(' ')[0],
            'India (LPA)': careersData[career].salary.india.max / 100000,
            'Global ($K)': careersData[career].salary.global.max / 1000
        }));
    };

    const getSkillsRadarData = () => {
        if (selectedCareers.length === 0) return [];

        const categories = ['Technical', 'Communication', 'Leadership', 'Creativity', 'Analytical'];

        return categories.map(category => {
            const data = { category };
            selectedCareers.forEach(career => {
                // Mock skill scores (in production, this would be real data)
                data[career] = Math.floor(Math.random() * 40) + 60;
            });
            return data;
        });
    };

    const difficultyToNumber = (difficulty) => {
        const mapping = {
            'Low': 1,
            'Low-Medium': 2,
            'Medium': 3,
            'Medium-High': 4,
            'High': 5
        };
        return mapping[difficulty] || 3;
    };

    const getDifficultyData = () => {
        return selectedCareers.map(career => ({
            name: career.split(' ')[0],
            difficulty: difficultyToNumber(careersData[career].difficulty)
        }));
    };

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '1200px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    <span className="text-gradient">Career Comparison</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Compare careers side-by-side to make an informed decision
                </p>
            </div>

            {/* Career Selection */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                    Select Careers to Compare (up to 3)
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                    {availableCareers.map(career => (
                        <button
                            key={career}
                            onClick={() => toggleCareer(career)}
                            disabled={!selectedCareers.includes(career) && selectedCareers.length >= 3}
                            className="btn"
                            style={{
                                background: selectedCareers.includes(career) ? 'var(--primary)' : 'var(--background)',
                                color: selectedCareers.includes(career) ? 'white' : 'var(--text-main)',
                                border: `2px solid ${selectedCareers.includes(career) ? 'var(--primary)' : 'var(--border)'}`,
                                padding: '1rem',
                                justifyContent: 'center',
                                opacity: !selectedCareers.includes(career) && selectedCareers.length >= 3 ? 0.5 : 1
                            }}
                        >
                            {career}
                        </button>
                    ))}
                </div>
            </div>

            {selectedCareers.length > 0 && (
                <>
                    {/* Salary Comparison */}
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Salary Comparison</h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={getSalaryData()}>
                                <XAxis dataKey="name" tick={{ fill: 'var(--text-main)' }} />
                                <YAxis tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip
                                    contentStyle={{
                                        background: 'var(--surface)',
                                        border: '1px solid var(--border)',
                                        borderRadius: 'var(--radius-md)'
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="India (LPA)" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="Global ($K)" fill="var(--secondary)" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Detailed Comparison Table */}
                    <div className="card" style={{ marginBottom: '2rem', overflowX: 'auto' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Detailed Comparison</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600' }}>Attribute</th>
                                    {selectedCareers.map(career => (
                                        <th key={career} style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: 'var(--primary)' }}>
                                            {career}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Difficulty</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                background: careersData[career].difficulty === 'High' ? 'rgba(239, 68, 68, 0.1)' :
                                                    careersData[career].difficulty.includes('Medium') ? 'rgba(245, 158, 11, 0.1)' :
                                                        'rgba(16, 185, 129, 0.1)',
                                                color: careersData[career].difficulty === 'High' ? '#EF4444' :
                                                    careersData[career].difficulty.includes('Medium') ? '#F59E0B' :
                                                        '#10B981',
                                                borderRadius: 'var(--radius-sm)',
                                                fontSize: '0.85rem',
                                                fontWeight: '600'
                                            }}>
                                                {careersData[career].difficulty}
                                            </span>
                                        </td>
                                    ))}
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Growth</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem', color: 'var(--text-main)' }}>
                                            {careersData[career].growth}
                                        </td>
                                    ))}
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Demand</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem', color: 'var(--text-main)' }}>
                                            {careersData[career].demand}
                                        </td>
                                    ))}
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Work-Life Balance</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem', color: 'var(--text-main)' }}>
                                            {careersData[career].workLifeBalance}
                                        </td>
                                    ))}
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Education Required</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            {careersData[career].education}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>Key Skills</td>
                                    {selectedCareers.map(career => (
                                        <td key={career} style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                                                {careersData[career].keySkills.slice(0, 3).map(skill => (
                                                    <span key={skill} style={{
                                                        padding: '0.25rem 0.5rem',
                                                        background: 'var(--background)',
                                                        border: '1px solid var(--border)',
                                                        borderRadius: '0.5rem',
                                                        fontSize: '0.75rem'
                                                    }}>
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Pros and Cons */}
                    <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: `repeat(${selectedCareers.length}, 1fr)` }}>
                        {selectedCareers.map(career => (
                            <div key={career} className="card">
                                <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                                    {career}
                                </h4>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <h5 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#10B981' }}>
                                        ✓ Pros
                                    </h5>
                                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                                        {careersData[career].pros.map((pro, idx) => (
                                            <li key={idx} style={{ marginBottom: '0.5rem' }}>{pro}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h5 style={{ fontSize: '1rem', marginBottom: '0.75rem', color: '#EF4444' }}>
                                        ✗ Cons
                                    </h5>
                                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                                        {careersData[career].cons.map((con, idx) => (
                                            <li key={idx} style={{ marginBottom: '0.5rem' }}>{con}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <button
                            onClick={() => alert('In production, this would generate a detailed PDF comparison report')}
                            className="btn btn-primary"
                        >
                            Download Comparison Report
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CareerComparison;
