import { createContext, useContext, useState, useEffect } from 'react';
import { properties, demoUser } from '../data/properties';

const API_BASE = 'http://localhost:3000/api';
const isObjectId = (val) => typeof val === 'string' && /^[0-9a-fA-F]{24}$/.test(val);

const defaultContextValue = {
    savedIds: demoUser.savedIds || [],
    savedProperties: (properties || []).filter((p) => (demoUser.savedIds || []).includes(p.id)),
    savedCount: (demoUser.savedIds || []).length,
    toggleSave: () => {},
    isSaved: (id) => (demoUser.savedIds || []).includes(id),
};

const SavedPropertiesContext = createContext(defaultContextValue);

export function SavedPropertiesProvider({ children }) {
    const userId = demoUser?._id || localStorage.getItem('unistay_user_id') || null;
    const [savedIds, setSavedIds] = useState(() => {
        const saved = localStorage.getItem('unistay_saved_properties');
        return saved ? JSON.parse(saved) : demoUser.savedIds;
    });

    useEffect(() => {
        localStorage.setItem(
            'unistay_saved_properties',
            JSON.stringify(savedIds)
        );
    }, [savedIds]);

    function toggleSave(id) {
        if (savedIds.includes(id)) {
            setSavedIds(savedIds.filter((item) => item !== id));
        } else {
            setSavedIds([...savedIds, id]);
        }
    }

    function isSaved(id) {
        return savedIds.includes(id);
    }

    const savedProperties = properties.filter((property) =>
        savedIds.includes(property.id)
    );

    return (
        <SavedPropertiesContext.Provider
            value={{
                savedIds,
                savedProperties,
                savedCount: savedIds.length,
                toggleSave,
                isSaved,
            }}
        >
            {children}
        </SavedPropertiesContext.Provider>
    );
}

export function useSavedProperties() {
    const context = useContext(SavedPropertiesContext);
    return context || defaultContextValue;
}
