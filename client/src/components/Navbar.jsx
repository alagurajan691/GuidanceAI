import { Link } from 'react-router-dom';
import { Compass, BookOpen, GraduationCap, User, Calendar } from 'lucide-react';

const Navbar = () => {
    return (
        <nav style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '4rem'
            }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Compass size={28} color="var(--primary)" />
                    <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
                        GuidanceAI
                    </span>
                </Link>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <NavLink to="/roadmap" icon={<BookOpen size={18} />} label="Career Roadmap" />
                    <NavLink to="/colleges" icon={<GraduationCap size={18} />} label="Govt Colleges" />
                    <NavLink to="/timeline" icon={<Calendar size={18} />} label="Timeline" />
                    <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                        Student Login
                    </Link>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, icon, label }) => (
    <Link to={to} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-muted)',
        fontWeight: '500',
        fontSize: '0.95rem'
    }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
    >
        {icon}
        <span>{label}</span>
    </Link>
);

export default Navbar;
