import { useState, useEffect } from 'react';
import liff from '@line/liff';

const useLiff = () => {
    const [liffError, setLiffError] = useState(null);
    const [liffProfile, setLiffProfile] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initLiff = async () => {
            try {
                await liff.init({ liffId: import.meta.env.VITE_LIFF_ID });
                if (liff.isLoggedIn()) {
                    setIsLoggedIn(true);
                    const profile = await liff.getProfile();
                    setLiffProfile(profile);
                } else {
                    liff.login();
                }
            } catch (error) {
                console.error('LIFF Initialization Error:', error);
                setLiffError(error.toString());
            } finally {
                setLoading(false);
            }
        };

        if (import.meta.env.VITE_LIFF_ID) {
            initLiff();
        } else {
            console.warn('VITE_LIFF_ID is not defined in .env');
            setLoading(false);
            setLiffError('VITE_LIFF_ID is missing');
        }
    }, []);

    return { liffProfile, isLoggedIn, loading, liffError };
};

export default useLiff;
