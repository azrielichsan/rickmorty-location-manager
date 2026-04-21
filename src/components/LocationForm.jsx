import { useState } from 'react';
import { useLocationContext } from '../context/LocationContext';

function LocationForm({ character }) {
    const [locationName, setLocationName] = useState('');
    const [message, setMessage] = useState('');

    const { assignCharacterToLocation } = useLocationContext();

    const handleSubmit = (event) => {
        event.preventDefault();

        const result = assignCharacterToLocation(locationName, {
        id: character.id,
        name: character.name,
        image: character.image,
        status: character.status,
        });

        setMessage(result.message);

        if (result.success) {
        setLocationName('');
        }
    };

    return (
        <div style={{ maxWidth: '460px' }}>
        <h3
            style={{
            margin: '0 0 8px',
            fontSize: '20px',
            }}
        >
            Assign to Location
        </h3>

        <p
            style={{
            margin: '0 0 12px',
            color: '#475569',
            fontSize: '14px',
            lineHeight: 1.5,
            }}
        >
            Enter a unique location name or use an existing one to place this character.
        </p>

        <form onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="Enter location name"
            value={locationName}
            onChange={(event) => setLocationName(event.target.value)}
            style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                outline: 'none',
                marginBottom: '10px',
                backgroundColor: '#ffffff',
            }}
            />

            <button
            type="submit"
            style={{
                width: '100%',
                padding: '10px 14px',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
            }}
            >
            Assign Character
            </button>
        </form>

        {message && (
            <p
            style={{
                marginTop: '10px',
                marginBottom: 0,
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: '#e2e8f0',
                color: '#334155',
                fontSize: '14px',
                lineHeight: 1.5,
            }}
            >
            {message}
            </p>
        )}
        </div>
    );
}

export default LocationForm;