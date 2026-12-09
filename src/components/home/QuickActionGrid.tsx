import React, { useState } from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    ViewStyle,
    FlatList,
} from 'react-native';
import {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, shadows } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

interface QuickActionItem {
    id: string;
    icon: string;
    label: string;
    onPress: () => void;
    color: string;
}

interface QuickActionGridProps {
    items: QuickActionItem[];
    style?: ViewStyle;
}

export const QuickActionGrid: React.FC<QuickActionGridProps> = ({
    items,
    style,
}) => {
    const renderItem = ({ item, index }: { item: QuickActionItem; index: number }) => (
        <QuickActionCard
            item={item}
            index={index}
            delay={index * 100}
        />
    );

    return (
        <View style={[{ marginHorizontal: -spacing.base }, style]}>
            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{
                    paddingHorizontal: spacing.base,
                    gap: spacing.md,
                    marginBottom: spacing.md,
                }}
                scrollEnabled={false}
            />
        </View>
    );
};

// Soft tinted background for the icon chip (works for 6-digit hex colours)
const tint = (color: string) =>
    /^#[0-9A-Fa-f]{6}$/.test(color) ? `${color}1A` : colors.primaryLight;

const QuickActionCard: React.FC<{
    item: QuickActionItem;
    index: number;
    delay: number;
}> = ({ item, index, delay }) => {
    const scale = useSharedValue(1);
    const [pressed, setPressed] = useState(false);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    return (
        <TouchableOpacity
            onPress={() => {
                scale.value = withSpring(0.95, { damping: 10, stiffness: 200 });
                setTimeout(() => {
                    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
                    item.onPress();
                }, 100);
            }}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            activeOpacity={0.7}
            style={{ flex: 1 }}
        >
            <Animated.View
                style={[
                    {
                        backgroundColor: colors.surface,
                        borderRadius: spacing.borderRadius.xl,
                        padding: spacing.base,
                        minHeight: 128,
                        justifyContent: 'space-between',
                        borderWidth: 1,
                        borderColor: colors.border,
                        ...(!pressed && shadows.sm),
                        opacity: pressed ? 0.85 : 1,
                    },
                    animatedStyle,
                ]}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                    }}
                >
                    <View
                        style={{
                            width: 48,
                            height: 48,
                            borderRadius: spacing.borderRadius.md,
                            backgroundColor: tint(item.color),
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <MaterialCommunityIcons
                            name={item.icon as any}
                            size={26}
                            color={item.color}
                        />
                    </View>
                    <MaterialCommunityIcons
                        name="arrow-top-right"
                        size={18}
                        color={colors.textTertiary}
                    />
                </View>
                <Text
                    style={{
                        fontSize: typography.scale.sm.fontSize,
                        lineHeight: typography.scale.sm.lineHeight,
                        fontFamily: typography.fontBodySemibold,
                        fontWeight: typography.weights.semibold,
                        color: colors.textPrimary,
                        marginTop: spacing.md,
                    }}
                    numberOfLines={2}
                >
                    {item.label}
                </Text>
            </Animated.View>
        </TouchableOpacity>
    );
};
