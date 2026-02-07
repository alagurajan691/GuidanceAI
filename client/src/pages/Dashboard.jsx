import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Calendar, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    const stream = localStorage.getItem('assessmentResult') || 'Science';

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, Student!</h1>
                <p style={{ color: 'var(--text-muted)' }}>Here is your personalized guidance overview.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                {/* Quick Stats/Links */}
                <DashboardCard
                    title="Your Stream"
                    value={stream}
                    icon={<BookOpen size={24} color="var(--primary)" />}
                    link="/roadmap"
                    linkText="View Roadmap"
                />
                <DashboardCard
                    title="Recommended Colleges"
                    value="5 Nearby"
                    icon={<GraduationCap size={24} color="var(--secondary)" />}
                    link="/colleges"
                    linkText="Explore Colleges"
                />
                <DashboardCard
                    title="Next Deadline"
                    value="May 15"
                    desc="TNEA Registration"
                    icon={<Calendar size={24} color="var(--accent)" />}
                    link="/timeline"
                    linkText="View Timeline"
                />
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Recommended Actions</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
                <ActionItem
                    title="Complete your profile"
                    desc="Add your Class 10/12 marks to get better college recommendations."
                />
                <ActionItem
                    title="Download Syllabus"
                    desc="Get the latest syllabus for your recommended entrance exams."
                />
                <ActionItem
                    title="Apply for Scholarship"
                    desc="Check eligibility for government scholarships."
                />
            </div>
        </div>
    );
};

const DashboardCard = ({ title, value, desc, icon, link, linkText }) => (
    <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{title}</p>
                <h3 style={{ fontSize: '1.75rem' }}>{value}</h3>
                {desc && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{desc}</p>}
            </div>
            <div style={{ padding: '0.75rem', background: 'var(--background)', borderRadius: 'var(--radius-md)' }}>
                {icon}
            </div>
        </div>
        <Link to={link} style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {linkText} <ArrowRight size={16} />
        </Link>
    </div>
);

const ActionItem = ({ title, desc }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
        <div>
            <h4 style={{ marginBottom: '0.25rem' }}>{title}</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{desc}</p>
        </div>
        <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Start</button>
    </div>
);

export default Dashboard;
