import React from 'react';
import { useCallback, useEffect, useState } from 'react';

const readStoredItems = (storageKey, seed) => {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : seed;
  } catch {
    return seed;
  }
};

const useMockResource = (storageKey, seed) => {
  const [items, setItems] = useState(() => readStoredItems(storageKey, seed));

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const createItem = useCallback((values) => {
    const id = `${storageKey.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`;
    const item = { ...values, id };
    setItems((current) => [item, ...current]);
    return item;
  }, [storageKey]);

  const updateItem = useCallback((id, values) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...values } : item));
  }, []);

  const deleteItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const resetItems = useCallback(() => setItems(seed), [seed]);

  return { items, createItem, updateItem, deleteItem, resetItems };
}

export default useMockResource;
