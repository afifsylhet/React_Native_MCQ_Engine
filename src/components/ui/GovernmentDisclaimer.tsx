import React from 'react';
import { Linking, Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

/**
 * Required by Google Play's Misleading Claims policy: apps that show
 * government-related information must state they are not a government
 * entity and link to working official sources.
 * Keep these URLs in sync with the Play Store listing description.
 */
export const OFFICIAL_SOURCES = [
    {
        label: 'Directorate General of Nursing and Midwifery (DGNM)',
        url: 'https://dgnm.gov.bd',
    },
    {
        label: 'Bangladesh Nursing and Midwifery Council (BNMC)',
        url: 'https://bnmc.gov.bd',
    },
] as const;

interface Props {
    style?: StyleProp<ViewStyle>;
}

export const GovernmentDisclaimer: React.FC<Props> = ({ style }) => (
    <View
        style={[
            {
                backgroundColor: colors.warningLight,
                borderColor: colors.warning,
                borderWidth: 1,
                borderRadius: 12,
                padding: 12,
            },
            style,
        ]}
    >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <MaterialCommunityIcons name="information-outline" size={18} color={colors.warning} />
            <Text style={{ fontSize: 13, fontWeight: '700', color: colors.textPrimary }}>
                Disclaimer / দাবিত্যাগ
            </Text>
        </View>
        <Text style={{ fontSize: 12, lineHeight: 18, color: colors.textSecondary }}>
            This app is NOT affiliated with, endorsed by, or representing any government entity,
            including DGNM or BNMC. It is an independent, private exam-preparation app. Exam
            notices, syllabus and other official information should always be verified from the
            official sources below.
        </Text>
        <Text style={{ fontSize: 12, lineHeight: 18, color: colors.textSecondary, marginTop: 4 }}>
            এই অ্যাপটি কোনো সরকারি প্রতিষ্ঠানের (DGNM বা BNMC সহ) সাথে সম্পৃক্ত নয় এবং কোনো সরকারি
            সংস্থার প্রতিনিধিত্ব করে না। সরকারি তথ্যের জন্য নিচের অফিসিয়াল ওয়েবসাইট দেখুন।
        </Text>
        <Text style={{ fontSize: 12, fontWeight: '700', color: colors.textPrimary, marginTop: 8 }}>
            Official sources:
        </Text>
        {OFFICIAL_SOURCES.map((s) => (
            <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} hitSlop={6}>
                <Text style={{ fontSize: 12, lineHeight: 20, color: colors.textSecondary }}>
                    • {s.label}:{' '}
                    <Text style={{ color: colors.primary, textDecorationLine: 'underline' }}>{s.url}</Text>
                </Text>
            </Pressable>
        ))}
    </View>
);
