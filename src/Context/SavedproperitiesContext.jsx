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
    const [dbSavedDocs, setDbSavedDocs] = useState([]);
    const [apiProperties, setApiProperties] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE}/properties`)
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setApiProperties(data);
                }
            })
            .catch((err) => {
                console.error('Error fetching properties for saved catalog:', err);
            });
    }, []);

    useEffect(() => {
        localStorage.setItem(
            'unistay_saved_properties',
            JSON.stringify(savedIds)
        );
    }, [savedIds]);

    useEffect(() => {
        if (!isObjectId(userId)) return;

        fetch(`${API_BASE}/saved/${userId}`)
            .then((res) => res.json())
            .then((rows) => {
                if (!Array.isArray(rows)) return;
                setDbSavedDocs(rows);
                const idsFromDb = rows
                    .map((row) => row.property_id?._id || row.property_id)
                    .filter(Boolean)
                    .map(String);
                setSavedIds(idsFromDb);
            })
            .catch((err) => {
                console.error('Error loading saved properties from backend:', err);
            });
    }, [userId]);

    async function toggleSave(id) {
        const key = String(id);
        const alreadySaved = savedIds.includes(key);

        setSavedIds((prev) =>
            alreadySaved ? prev.filter((item) => String(item) !== key) : [...prev, key]
        );

        if (isObjectId(userId) && isObjectId(key)) {
            try {
                const res = await fetch(`${API_BASE}/saved/toggle`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_id: userId, property_id: key }),
                });
                if (res.ok) {
                    const refreshed = await fetch(`${API_BASE}/saved/${userId}`).then((r) => r.json());
                    if (Array.isArray(refreshed)) {
                        setDbSavedDocs(refreshed);
                    }
                }
            } catch (err) {
                console.error('Error syncing saved property to backend:', err);
            }
        }
    }

    function isSaved(id) {
        return savedIds.includes(String(id));
    }

    const populatedFromDb = dbSavedDocs
        .map((row) => row.property_id)
        .filter((item) => item && typeof item === 'object');

    const combinedCatalog = [...populatedFromDb, ...(properties || [])];
    const savedProperties = combinedCatalog.filter((property, index, arr) => {
        const propKey = String(property._id || property.id);
        const isInSaved = savedIds.includes(propKey);
        const firstIndex = arr.findIndex(
            (candidate) => String(candidate._id || candidate.id) === propKey
        );
        return isInSaved && firstIndex === index;
    });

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