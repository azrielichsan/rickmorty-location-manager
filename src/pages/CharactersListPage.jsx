import { useQuery } from '@apollo/client/react';
import { GET_CHARACTERS } from '../graphql/queries';
import CharacterCard from '../components/CharacterCard';
import Navbar from '../components/Navbar';

function CharactersListPage() {
    const { data, loading, error } = useQuery(GET_CHARACTERS);

    if (loading) {
        return (
        <div>
            <Navbar />
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 16px' }}>
            <p>Loading characters...</p>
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

    return (
        <div>
        <Navbar />

        <main
            style={{
                maxWidth: '1100px',
                margin: '0 auto',
                padding: '32px 32px 48px',
            }}
        >
            <div style={{ marginBottom: '24px' }}>
            <h1
                style={{
                margin: '0 0 10px',
                fontSize: '36px',
                lineHeight: 1.2,
                }}
        >
                Characters List
            </h1>
            <p
                style={{
                margin: 0,
                color: '#475569',
                fontSize: '16px',
                }}
            >
                Browse Rick and Morty characters and assign them to custom locations.
            </p>
            </div>

            <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '16px',
            }}
            >
                {data?.characters?.results?.map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
                </div>
            </main>
        </div>
    );
}

export default CharactersListPage;