import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useLocationContext } from '../context/LocationContext';
import LocationList from '../components/LocationList';
import CharacterCard from '../components/CharacterCard';

function CharacterByLocationPage() {
    const { locations } = useLocationContext();
    const [selectedLocation, setSelectedLocation] = useState(null);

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
            <div style={{ marginBottom: '24px' }}>
            <h1
                style={{
                margin: '0 0 10px',
                fontSize: '36px',
                lineHeight: 1.2,
                }}
            >
                Character By Location
            </h1>

            <p
                style={{
                margin: 0,
                color: '#475569',
                fontSize: '16px',
                }}
            >
                View and manage characters assigned to each location.
            </p>
            </div>

            <LocationList
            locations={locations}
            selectedId={selectedLocation?.id}
            onSelect={setSelectedLocation}
            />

            {!selectedLocation && (
            <div
                style={{
                    marginTop: '20px',
                    padding: '24px',
                    borderRadius: '16px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    textAlign: 'center',
                }}
            >
                <p style={{ margin: 0, color: '#475569' }}>
                Select a location to see its characters.
                </p>
            </div>
            )}

            {selectedLocation && (
            <section style={{ marginTop: '24px' }}>
                <h3
                style={{
                    margin: '0 0 16px',
                    fontSize: '24px',
                }}
                >
                Characters in "{selectedLocation.name}"
                </h3>

                {selectedLocation.characters.length === 0 ? (
                <div
                    style={{
                    padding: '20px',
                    borderRadius: '16px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    textAlign: 'center',
                    }}
                >
                    <p style={{ margin: 0, color: '#475569' }}>
                    No characters in this location.
                    </p>
                </div>
                ) : (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 260px))',
                        gap: '16px',
                        justifyContent: 'start',
                    }}
                >
                    {selectedLocation.characters.map((char) => (
                        <CharacterCard key={char.id} character={char} />
                    ))}
                </div>
                )}
            </section>
            )}
        </main>
        </div>
    );
}

export default CharacterByLocationPage;