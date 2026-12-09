// Deep-indigo design palette.
// Token names are unchanged so every existing screen picks up the new look.
export const colors = {
    // Primary (indigo)
    primary: '#4F46E5',
    primaryLight: '#EEF2FF',
    primaryDark: '#3730A3',

    // Accent (amber — CTAs, streaks, highlights)
    accent: '#F59E0B',
    accentLight: '#FEF3C7',

    // Semantic (slightly deeper tones for legible text on light tints)
    success: '#059669',
    successLight: '#D1FAE5',
    danger: '#DC2626',
    dangerLight: '#FEE2E2',
    warning: '#D97706',
    warningLight: '#FEF3C7',
    info: '#2563EB',
    infoLight: '#DBEAFE',

    // Background & Surface (cool neutrals)
    background: '#F5F6FA',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF0F6',

    // Border
    border: '#E5E7EB',
    borderStrong: '#CBD5E1',

    // Text
    textPrimary: '#111827',
    textSecondary: '#4B5563',
    textTertiary: '#9CA3AF',
    textInverse: '#FFFFFF',

    // Question States
    correct: '#059669',
    incorrect: '#DC2626',
    unanswered: '#9CA3AF',
    selected: '#4F46E5',

    // Additional
    overlay: 'rgba(17, 24, 39, 0.55)',
    shadow: '#1E1B4B',

    // Aliases (map legacy names onto canonical palette)
    error: '#DC2626',
    errorLight: '#FEE2E2',
    secondary: '#4B5563',
};

// Gradient presets (used by headers / hero banners)
export const gradients = {
    primary: ['#4338CA', '#6366F1'] as const,
    hero: ['#312E81', '#4F46E5', '#7C3AED'] as const,
    soft: ['#EEF2FF', '#F5F6FA'] as const,
};

// Elevation presets — soft, indigo-tinted shadows
export const shadows = {
    sm: {
        shadowColor: '#1E1B4B',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
        elevation: 1,
    },
    md: {
        shadowColor: '#1E1B4B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
    },
    lg: {
        shadowColor: '#1E1B4B',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 8,
    },
};
