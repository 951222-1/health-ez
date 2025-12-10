"use client";

import { useState, useEffect } from 'react';
import { provideAiSuggestionsForTherapists, ProvideAiSuggestionsForTherapistsOutput } from '@/ai/flows/provide-ai-suggestions-for-therapists';
import type { Patient, Role } from '@/lib/types';

export function useAiTherapistSuggestion(patient: Patient | undefined, role: Role) {
    const [suggestion, setSuggestion] = useState<ProvideAiSuggestionsForTherapistsOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!patient) return;

        const fetchSuggestion = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const result = await provideAiSuggestionsForTherapists({
                    patientName: patient.name,
                    vas: patient.lastVas,
                    rpe: patient.lastRpe || 0,
                    condition: patient.condition,
                    riskFactors: patient.risk,
                    currentPlan: 'Varies', // This is a mock value for the prototype
                    therapistName: 'Dr. AI', // This is a mock value for the prototype
                    role: role.name
                });
                setSuggestion(result);
            } catch (e) {
                setError('Failed to fetch AI suggestion.');
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };

        const timer = setTimeout(fetchSuggestion, 500); // Debounce/delay for better UX
        return () => clearTimeout(timer);

    }, [patient, role]);

    return { suggestion, isLoading, error };
}
