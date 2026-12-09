import React from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { colors, shadows } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export interface CardProps {
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    shadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    style,
    shadow = true,
}) => {
    return (
        <View
            style={[
                {
                    backgroundColor: colors.surface,
                    borderRadius: spacing.borderRadius.xl,
                    padding: spacing.base,
                    borderWidth: 1,
                    borderColor: 'rgba(229, 231, 235, 0.8)',
                    ...(shadow && shadows.md),
                },
                style,
            ]}
        >
            {children}
        </View>
    );
};
