function LocationList({ locations, onSelect, selectedId }) {
    if (!locations.length) {
        return (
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
            No locations yet. Assign a character to create one.
            </p>
        </div>
        );
    }

    return (
        <div style={{ marginBottom: '24px' }}>
        <h3
            style={{
            margin: '0 0 12px',
            fontSize: '22px',
            }}
        >
            Locations
        </h3>

        <div
            style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            }}
        >
            {locations.map((loc) => {
            const isActive = selectedId === loc.id;

            return (
                <button
                key={loc.id}
                onClick={() => onSelect(loc)}
                style={{
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    cursor: 'pointer',
                    backgroundColor: isActive ? '#0f172a' : '#ffffff',
                    color: isActive ? '#ffffff' : '#0f172a',
                    fontWeight: 600,
                    transition: '0.2s',
                }}
                >
                {loc.name}
                </button>
            );
            })}
        </div>
        </div>
    );
}

export default LocationList;