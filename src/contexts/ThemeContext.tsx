import { createContext, ReactNode, useContext } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

type ThemeContextType = {
    colorScheme: 'light' | 'dark';
    isDark: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const systemColorScheme = useRNColorScheme();
    const colorScheme = systemColorScheme ?? 'light';
    const isDark = colorScheme === 'dark';

    return (
        <ThemeContext.Provider value={{ colorScheme, isDark }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
