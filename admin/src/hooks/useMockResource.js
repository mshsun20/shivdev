import React from 'react';


const readStoredItems = (storageKey, seed) => {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : seed;
  } catch {
    return seed;
  }
};

const useMockResource = (storageKey, seed) => {
  // A function-valued seed is treated as an asynchronous data loader.
  const isApiResource = typeof seed === 'function';

  const [items, setItems] = React.useState(() =>
    isApiResource ? [] : readStoredItems(storageKey, seed)
  );

  const [loading, setLoading] = React.useState(isApiResource);
  const [error, setError] = React.useState(null);

  // Fetch API data when seed is an asynchronous loader.
  React.useEffect(() => {
    if (!isApiResource) return;

    let active = true;

    const loadItems = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await seed();

        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(`Failed to load ${storageKey}:`, err);

        if (active) {
          setError(err.message || 'Failed to load records.');
          setItems([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadItems();

    return () => {
      active = false;
    };
  }, [storageKey, seed, isApiResource]);

  // Preserve existing localStorage functionality for mock resources.
  React.useEffect(() => {
    if (isApiResource) return;

    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey, isApiResource]);

  const createItem = React.useCallback((values) => {
    const id = `${storageKey.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`;
    const item = { ...values, id };

    setItems((current) => [item, ...current]);

    return item;
  }, [storageKey]);

  const updateItem = React.useCallback((id, values) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, ...values } : item
      )
    );
  }, []);

  const deleteItem = React.useCallback((id) => {
    setItems((current) =>
      current.filter((item) => item.id !== id)
    );
  }, []);

  const resetItems = React.useCallback(async () => {
    if (isApiResource) {
      try {
        setLoading(true);
        setError(null);

        const data = await seed();
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Failed to reload records.');
      } finally {
        setLoading(false);
      }
    } else {
      setItems(seed);
    }
  }, [seed, isApiResource]);

  return {
    items,
    loading,
    error,
    createItem,
    updateItem,
    deleteItem,
    resetItems
  };
};

export default useMockResource;
