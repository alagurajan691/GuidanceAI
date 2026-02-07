import { ArrowRight, MapPin, Target, Brain, FileText, BarChart, BookOpen, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section style={{
                padding: '6rem 0',
                textAlign: 'center',
                background: 'radial-gradient(circle at top center, rgba(79, 70, 229, 0.1) 0%, transparent 70%)'
            }}>
                <div className="container">
                    <h1 style={{
                        fontSize: '3.5rem',
                        marginBottom: '1.5rem',
                        maxWidth: '800px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                        Shape Your Future with <br />
                        <span className="text-gradient">AI-Powered Guidance</span>
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-muted)',
                        maxWidth: '600px',
                        margin: '0 auto 2.5rem'
                    }}>
                        Discover your strengths, analyze skill gaps, explore careers, and build a personalized learning path.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/career-quiz" className="btn btn-primary">
                            Take Career Quiz <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                        <Link to="/skill-gap" className="btn btn-outline">
                            Analyze Skills
                        </Link>
                    </div>
                </div>
            </section>

            {/* AI Features Section */}
            <section style={{ padding: '4rem 0', background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                            <span className="text-gradient">Powerful AI Features</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                            Everything you need for career success, powered by intelligent algorithms
                        </p>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}>
                        <FeatureCard
                            icon={<Brain size={32} color="var(--primary)" />}
                            title="Career Quiz"
                            description="15-question intelligent quiz with personalized career recommendations and salary insights"
                            link="/career-quiz"
                        />
                        <FeatureCard
                            icon={<TrendingUp size={32} color="var(--secondary)" />}
                            title="Skill Gap Analyzer"
                            description="Compare your skills against target roles with visual radar charts and learning recommendations"
                            link="/skill-gap"
                        />
                        <FeatureCard
                            icon={<FileText size={32} color="var(--accent)" />}
                            title="Resume Analyzer"
                            description="Get ATS score, keyword suggestions, and actionable improvements for your resume"
                            link="/resume-analyzer"
                        />
                        <FeatureCard
                            icon={<BarChart size={32} color="var(--primary)" />}
                            title="Career Comparison"
                            description="Compare careers side-by-side with salary, growth, difficulty, and pros/cons analysis"
                            link="/career-comparison"
                        />
                        <FeatureCard
                            icon={<BookOpen size={32} color="var(--secondary)" />}
                            title="Learning Path"
                            description="Curated courses, study plans, progress tracking, and streak system for continuous growth"
                            link="/learning-path"
                        />
                        <FeatureCard
                            icon={<MapPin size={32} color="var(--accent)" />}
                            title="College Finder"
                            description="Find government degree colleges near you with detailed admission information"
                            link="/colleges"
                        />
                    </div>
                </div>
            </section>

            {/* Original Features Grid */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                            Complete Career Guidance
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                            From assessment to admission, we've got you covered
                        </p>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <FeatureCard
                            icon={<Target size={32} color="var(--primary)" />}
                            title="Smart Assessment"
                            description="Take our AI-driven test to identify your core strengths and best-fit career streams."
                            link="/assessment"
                        />
                        <FeatureCard
                            icon={<ArrowRight size={32} color="var(--secondary)" />}
                            title="Career Roadmap"
                            description="Visualize your journey from degree to job with clear, actionable steps."
                            link="/roadmap"
                        />
                        <FeatureCard
                            icon={<MapPin size={32} color="var(--accent)" />}
                            title="Admission Timeline"
                            description="Never miss important dates with our comprehensive admission calendar."
                            link="/timeline"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                padding: '5rem 0',
                background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(79, 70, 229, 0.1))',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        Ready to Start Your Journey?
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                        Take the first step towards your dream career today
                    </p>
                    <Link to="/career-quiz" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                        Start Career Quiz <ArrowRight size={24} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, link }) => (
    <Link to={link || '#'} style={{ textDecoration: 'none' }}>
        <div className="card" style={{ height: '100%', transition: 'all 0.3s', cursor: 'pointer' }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
            }}
        >
            <div style={{
                width: '3rem',
                height: '3rem',
                background: 'rgba(79, 70, 229, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
            }}>
                {icon}
            </div>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{description}</p>
        </div>
    </Link>
);

export default Home;

