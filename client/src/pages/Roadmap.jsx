import { useState, useEffect } from 'react';
import { ArrowRight, Book, Briefcase, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Roadmap = () => {
    const [stream, setStream] = useState('Science'); // Default fallback

    useEffect(() => {
        const savedResult = localStorage.getItem('assessmentResult');
        if (savedResult) {
            setStream(savedResult);
        }
    }, []);

    const roadmaps = {
        Science: {
            degrees: ['B.Tech / B.E', 'B.Sc (Physics/Chem/Math)', 'MBBS / BDS', 'B.Arch'],
            jobs: ['Software Engineer', 'Data Scientist', 'Doctor', 'Researcher', 'Civil Engineer'],
            higherEd: ['M.Tech', 'M.Sc', 'MBA', 'PhD']
        },
        Arts: {
            degrees: ['BA (History/Pol Sci)', 'BA (English)', 'B.Des', 'BFA'],
            jobs: ['Journalist', 'Content Writer', 'Graphic Designer', 'Civil Services (IAS/IPS)', 'Teacher'],
            higherEd: ['MA', 'MBA', 'M.Des', 'PhD']
        },
        Commerce: {
            degrees: ['B.Com', 'BBA', 'CA / CS', 'B.Eco'],
            jobs: ['Accountant', 'Financial Analyst', 'Investment Banker', 'HR Manager', 'Auditor'],
            higherEd: ['M.Com', 'MBA', 'CFA', 'PhD']
        },
        Vocational: {
            degrees: ['B.Voc', 'Diploma in Engg', 'Hotel Management', 'Fashion Tech'],
            jobs: ['Technician', 'Chef', 'Fashion Stylist', 'Event Manager', 'Skilled Trade'],
            higherEd: ['Advanced Diploma', 'Specialized Certifications', 'Bachelor Degree']
        }
    };

    const currentRoadmap = roadmaps[stream] || roadmaps.Science;

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    Your Career Path: <span className="text-gradient">{stream}</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Based on your interests, here is a recommended roadmap for your future.
                </p>
            </div>

            <div style={{ display: 'grid', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>

                {/* Step 1: Undergraduate Degrees */}
                <Section title="Step 1: Undergraduate Options" icon={<GraduationCap size={28} color="var(--primary)" />}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {currentRoadmap.degrees.map((degree, idx) => (
                            <Card key={idx} text={degree} />
                        ))}
                    </div>
                </Section>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <ArrowRight size={32} color="var(--text-muted)" style={{ transform: 'rotate(90deg)' }} />
                </div>

                {/* Step 2: Career Opportunities */}
                <Section title="Step 2: Career Opportunities" icon={<Briefcase size={28} color="var(--secondary)" />}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {currentRoadmap.jobs.map((job, idx) => (
                            <Card key={idx} text={job} highlight />
                        ))}
                    </div>
                </Section>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <ArrowRight size={32} color="var(--text-muted)" style={{ transform: 'rotate(90deg)' }} />
                </div>

                {/* Step 3: Higher Education */}
                <Section title="Step 3: Higher Education" icon={<Book size={28} color="var(--accent)" />}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {currentRoadmap.higherEd.map((course, idx) => (
                            <Card key={idx} text={course} />
                        ))}
                    </div>
                </Section>

            </div>

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <Link to="/colleges" className="btn btn-primary">
                    Find Colleges for {stream} <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                </Link>
            </div>
        </div>
    );
};

const Section = ({ title, icon, children }) => (
    <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            {icon}
            <h2 style={{ fontSize: '1.5rem' }}>{title}</h2>
        </div>
        {children}
    </div>
);

const Card = ({ text, highlight }) => (
    <div style={{
        padding: '1rem',
        background: highlight ? 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(79, 70, 229, 0.1))' : 'var(--background)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
        textAlign: 'center',
        fontWeight: '500',
        color: highlight ? 'var(--primary-dark)' : 'var(--text-main)'
    }}>
        {text}
    </div>
);

export default Roadmap;
