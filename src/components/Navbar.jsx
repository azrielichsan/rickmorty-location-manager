import { NavLink, Link } from 'react-router-dom';

function Navbar() {
    const linkStyle = ({ isActive }) => ({
        textDecoration: 'none',
        padding: '10px 14px',
        borderRadius: '10px',
        backgroundColor: isActive ? '#38bdf8' : 'transparent',
        color: isActive ? '#0f172a' : '#e2e8f0',
        fontWeight: 600,
        transition: '0.2s ease-in-out',
    });

    return (
        <nav
        style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            backgroundColor: '#0f172a',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
        }}
        >
        <div
            style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            }}
        >
            {/* 🔥 Logo clickable ke home */}
            <Link
            to="/"
            style={{
                textDecoration: 'none',
            }}
            >
            <h2
                style={{
                margin: 0,
                color: '#38bdf8',
                fontSize: '28px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: '0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.opacity = '0.8')}
                onMouseLeave={(e) => (e.target.style.opacity = '1')}
            >
                RickMorty App
            </h2>
            </Link>

            <div
            style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
            }}
            >
            <NavLink to="/" style={linkStyle}>
                Characters
            </NavLink>

            <NavLink to="/locations" style={linkStyle}>
                Locations
            </NavLink>
            </div>
        </div>
        </nav>
    );
}

export default Navbar;