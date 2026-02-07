import { useState } from 'react';
import { colleges } from '../data/colleges';
import { Search, MapPin, BookOpen, Info } from 'lucide-react';

const Colleges = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStream, setFilterStream] = useState('All');

    const filteredColleges = colleges.filter(college => {
        const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            college.district.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStream === 'All' || college.stream === filterStream;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Find Government Colleges</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Explore affordable and quality education options near you.
                </p>
            </div>

            {/* Search and Filter */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                justifyContent: 'center'
            }}>
                <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                    <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Search by name or district..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 3rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border)',
                            fontSize: '1rem',
                            outline: 'none'
                        }}
                    />
                </div>
                <select
                    value={filterStream}
                    onChange={(e) => setFilterStream(e.target.value)}
                    style={{
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border)',
                        fontSize: '1rem',
                        outline: 'none',
                        cursor: 'pointer',
                        backgroundColor: 'var(--surface)'
                    }}
                >
                    <option value="All">All Streams</option>
                    <option value="Science">Science</option>
                    <option value="Arts">Arts</option>
                    <option value="Commerce">Commerce</option>
                </select>
            </div>

            {/* College List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {filteredColleges.map(college => (
                    <div key={college.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <span style={{
                                background: 'rgba(79, 70, 229, 0.1)',
                                color: 'var(--primary)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '1rem',
                                fontSize: '0.8rem',
                                fontWeight: '600'
                            }}>
                                {college.stream}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{college.name}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            <MapPin size={16} />
                            <span>{college.district}</span>
                        </div>

                        <div style={{ marginTop: 'auto' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                {college.courses.slice(0, 2).map((course, idx) => (
                                    <span key={idx} style={{ background: 'var(--background)', border: '1px solid var(--border)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.85rem' }}>
                                        {course}
                                    </span>
                                ))}
                                {college.courses.length > 2 && <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>+{college.courses.length - 2} more</span>}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                <span style={{ fontWeight: '600', color: 'var(--primary-dark)' }}>{college.fees}</span>
                                <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                    Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredColleges.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
                    <Info size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>No colleges found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Colleges;
