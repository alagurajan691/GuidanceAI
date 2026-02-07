import { Calendar, Clock, CheckCircle } from 'lucide-react';

const events = [
    {
        id: 1,
        date: "May 15, 2025",
        title: "TNEA Registration Starts",
        description: "Online registration for Tamil Nadu Engineering Admissions opens.",
        status: "Upcoming"
    },
    {
        id: 2,
        date: "May 20, 2025",
        title: "Arts & Science College Applications",
        description: "Application forms available for Government Arts and Science Colleges.",
        status: "Upcoming"
    },
    {
        id: 3,
        date: "June 10, 2025",
        title: "NEET UG Exam",
        description: "National Eligibility cum Entrance Test for medical aspirants.",
        status: "Upcoming"
    },
    {
        id: 4,
        date: "July 05, 2025",
        title: "Engineering Counseling Round 1",
        description: "Choice filling and seat allotment for top rankers.",
        status: "Upcoming"
    },
    {
        id: 5,
        date: "April 10, 2025",
        title: "JEE Main Session 2",
        description: "Joint Entrance Examination for engineering colleges.",
        status: "Completed"
    }
];

const Timeline = () => {
    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Admission Timeline</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                    Stay updated with important dates for exams, applications, and counseling.
                </p>
            </div>

            <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                {/* Vertical Line */}
                <div style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    bottom: '0',
                    width: '2px',
                    background: 'var(--border)'
                }}></div>

                <div style={{ display: 'grid', gap: '2rem' }}>
                    {events.map((event, index) => (
                        <div key={event.id} style={{ position: 'relative' }}>
                            {/* Dot */}
                            <div style={{
                                position: 'absolute',
                                left: '-2.4rem',
                                top: '0.5rem',
                                width: '1rem',
                                height: '1rem',
                                borderRadius: '50%',
                                background: event.status === 'Completed' ? 'var(--text-muted)' : 'var(--primary)',
                                border: '2px solid var(--surface)',
                                boxShadow: '0 0 0 2px var(--border)'
                            }}></div>

                            <div className="card" style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                    <span style={{
                                        fontWeight: '600',
                                        color: event.status === 'Completed' ? 'var(--text-muted)' : 'var(--primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        <Calendar size={16} /> {event.date}
                                    </span>
                                    <StatusBadge status={event.status} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: event.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-main)' }}>
                                    {event.title}
                                </h3>
                                <p style={{ color: 'var(--text-muted)' }}>{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    let color = 'var(--text-muted)';
    let bg = 'var(--border)';
    let icon = <Clock size={14} />;

    if (status === 'Upcoming') {
        color = 'var(--primary)';
        bg = 'rgba(79, 70, 229, 0.1)';
    } else if (status === 'Ongoing') {
        color = 'var(--accent)';
        bg = 'rgba(245, 158, 11, 0.1)';
    } else if (status === 'Completed') {
        color = 'var(--text-muted)';
        bg = 'var(--border)';
        icon = <CheckCircle size={14} />;
    }

    return (
        <span style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            background: bg,
            color: color,
            padding: '0.25rem 0.5rem',
            borderRadius: '1rem',
            fontSize: '0.75rem',
            fontWeight: '600'
        }}>
            {icon} {status}
        </span>
    );
};

export default Timeline;
