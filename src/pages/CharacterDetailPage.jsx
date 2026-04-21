import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { GET_CHARACTER_DETAIL } from '../graphql/queries';
import Navbar from '../components/Navbar';
import LocationForm from '../components/LocationForm';

function getStatusColor(status) {
    if (status === 'Alive') return '#16a34a';
    if (status === 'Dead') return '#dc2626';
    return '#64748b';
    }

    function CharacterDetailPage() {
    const { id } = useParams();

    const { data, loading, error } = useQuery(GET_CHARACTER_DETAIL, {
        variables: { id },
    });

    if (loading) {
        return (
        <div>
            <Navbar />
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' }}>
            <p>Loading character detail...</p>
            </div>
        </div>
        );
    }

    if (error) {
        return (
        <div>
            <Navbar />
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' }}>
            <p>Error: {error.message}</p>
            </div>
        </div>
        );
    }

    const character = data?.character;

    return (
        <div>
        <Navbar />

        <main
            style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '24px 16px 40px',
            }}
        >
            <h1
            style={{
                margin: '0 0 20px',
                fontSize: '36px',
                lineHeight: 1.2,
            }}
            >
            Character Detail
            </h1>

            <section
            style={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                padding: '24px',
                boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
                border: '1px solid #e2e8f0',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px',
                alignItems: 'start',
            }}
            >
            <div>
                <img
                src={character.image}
                alt={character.name}
                style={{
                    width: '100%',
                    maxWidth: '360px',
                    borderRadius: '20px',
                    objectFit: 'cover',
                }}
                />
            </div>

            <div>
                <h2
                style={{
                    margin: '0 0 10px',
                    fontSize: '32px',
                    lineHeight: 1.2,
                }}
                >
                {character.name}
                </h2>

                <span
                style={{
                    display: 'inline-block',
                    marginBottom: '20px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    backgroundColor: getStatusColor(character.status),
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 700,
                }}
                >
                {character.status}
                </span>

                <div
                style={{
                    display: 'grid',
                    gap: '12px',
                    marginBottom: '24px',
                }}
                >
                <p style={{ margin: 0 }}>
                    <strong>Species:</strong> {character.species}
                </p>
                <p style={{ margin: 0 }}>
                    <strong>Gender:</strong> {character.gender}
                </p>
                <p style={{ margin: 0 }}>
                    <strong>Origin:</strong> {character.origin?.name}
                </p>
                <p style={{ margin: 0 }}>
                    <strong>Current Location:</strong> {character.location?.name}
                </p>
                </div>

                <div
                    style={{
                        maxWidth: '520px',
                        padding: '18px',
                        borderRadius: '18px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                    }}
                >
                    <LocationForm character={character} />
                </div>
            </div>
            </section>
        </main>
        </div>
    );
}

export default CharacterDetailPage;