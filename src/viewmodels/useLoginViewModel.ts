import { useState } from 'react';
import type { LoginModel } from '../models/LoginModel';
import { firebaseService } from '../services/FirebaseService';

export const useLoginViewModel = () => {
    const [credentials, setCredentials] = useState<LoginModel>({
        username: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCredentials((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await firebaseService.loginWithEmail(credentials.username, credentials.password);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLoginAnonymously = async () => {
        setLoading(true);
        setError(null);
        try {
            await firebaseService.loginAnonymously();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return {
        credentials,
        loading,
        error,
        handleInputChange,
        handleLogin,
        handleLoginAnonymously,
    };
};
