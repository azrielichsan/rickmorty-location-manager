import { Link } from 'react-router-dom';

function getStatusColor(status) {
        if (status === 'Alive') return '#16a34a';
        if (status === 'Dead') return '#dc2626';
        return '#64748b';
    }

    function CharacterCard({ character }) {
        return (
            <Link
                to={`/character/${character.id}`}
                style={{
                    textDecoration: 'none',
                    color: 'inherit',
                }}
                >
                    <div
                        style={{
                        height: '100%',
                        borderRadius: '18px',
                        overflow: 'hidden',
                        backgroundColor: '#ffffff',
                        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
                        border: '1px solid #e2e8f0',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                >
                    <img
                    src={character.image}
                    alt={character.name}
                    style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        objectFit: 'cover',
                    }}
                    />

                    <div style={{ padding: '14px' }}>
                    <h3
                        style={{
                        margin: '0 0 8px',
                        fontSize: '18px',
                        lineHeight: 1.3,
                        }}
                    >
                        {character.name}
                    </h3>

                    <span
                        style={{
                        display: 'inline-block',
                        padding: '6px 10px',
                        borderRadius: '999px',
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#ffffff',
                        backgroundColor: getStatusColor(character.status),
                        }}
                    >
                        {character.status}
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default CharacterCard;