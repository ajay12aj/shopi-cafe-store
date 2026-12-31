
import { useCallback, useEffect, useRef, useState } from "react";

const useLocalStorage = (key, initialValue) => {
  const fallbackValue = useRef(initialValue);

  const [storedValue, setStoredValue] = useState(() => {
    try {
      const savedValue = window.localStorage.getItem(key);

      return savedValue !== null
        ? JSON.parse(savedValue)
        : fallbackValue.current;
    } catch (error) {
      console.error(`Unable to read localStorage key: ${key}`, error);
      return fallbackValue.current;
    }
  });

  // Update React state.
  const setValue = useCallback((value) => {
    setStoredValue((previousValue) => {
      return typeof value === "function"
        ? value(previousValue)
        : value;
    });
  }, []);

  // Persist changes to localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Unable to save localStorage key: ${key}`, error);
    }
  }, [key, storedValue]);

  // Listen for changes made in other browser tabs.
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key !== key && event.key !== null) {
        return;
      }

      if (event.newValue === null) {
        setStoredValue(fallbackValue.current);
        return;
      }

      try {
        setStoredValue(JSON.parse(event.newValue));
      } catch (error) {
        console.error(`Invalid localStorage data: ${key}`, error);
        setStoredValue(fallbackValue.current);
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key]);

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Unable to remove localStorage key: ${key}`, error);
    }

    setStoredValue(fallbackValue.current);
  }, [key]);

  return [storedValue, setValue, removeValue];
};

export default useLocalStorage;
