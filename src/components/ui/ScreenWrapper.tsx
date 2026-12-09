import React from 'react';
import {
    View,
    ScrollView,
    ViewStyle,
    StatusBar,
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

interface ScreenWrapperProps {
    children: React.ReactNode;
    style?: ViewStyle;
    backgroundColor?: string;
    scrollable?: boolean;
    safeTop?: boolean;
    /** Colour behind the status bar (defaults to backgroundColor) — for screens with a coloured header */
    topInsetColor?: string;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
    children,
    style,
    backgroundColor = colors.background,
    scrollable = false,
    safeTop = true,
    topInsetColor,
}) => {
    const content = scrollable ? (
        <ScrollView
            style={{ flex: 1, backgroundColor }}
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
        >
            {children}
        </ScrollView>
    ) : (
        <View style={{ flex: 1, backgroundColor, ...style }}>{children}</View>
    );

    // Bottom inset is left to the tab bar / navigator to avoid double padding.
    const edges: Edge[] = safeTop ? ['top', 'left', 'right'] : ['left', 'right'];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: topInsetColor ?? backgroundColor }} edges={edges}>
            <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
            {content}
        </SafeAreaView>
    );
};
