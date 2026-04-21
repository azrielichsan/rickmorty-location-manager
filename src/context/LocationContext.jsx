import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const LocationContext = createContext();

export function LocationProvider({ children }) {
    const [locations, setLocations] = useLocalStorage('locations', []);

    const assignCharacterToLocation = (locationName, character) => {
    const trimmedName = locationName.trim();

    if (!trimmedName) {
        return { success: false, message: 'Location name is required.' };
    }

    const isCharacterAlreadyAssigned = locations.some((location) =>
        location.characters.some((item) => item.id === character.id)
    );

    if (isCharacterAlreadyAssigned) {
        return {
            success: false,
            message: 'This character has already been assigned to a location.',
        };
    }

    const existingLocation = locations.find(
        (location) => location.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (existingLocation) {
        const updatedLocations = locations.map((location) => {
            if (location.name.toLowerCase() === trimmedName.toLowerCase()) {
            return {
                ...location,
                characters: [...location.characters, character],
            };
            }
            return location;
        });

        setLocations(updatedLocations);

        return {
            success: true,
            message: 'Character assigned to existing location successfully.',
        };
        }

        const newLocation = {
        id: crypto.randomUUID(),
        name: trimmedName,
        characters: [character],
        };

        setLocations([...locations, newLocation]);

        return {
        success: true,
        message: 'Character assigned to new location successfully.',
        };
    };

    return (
        <LocationContext.Provider value={{ locations, assignCharacterToLocation }}>
        {children}
        </LocationContext.Provider>
    );
}

export function useLocationContext() {
    return useContext(LocationContext);
}