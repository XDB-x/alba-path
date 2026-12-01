import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, MapPin } from 'lucide-react-native';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { SearchBar } from '../../src/components/SearchBar';
import { SCHOOLS } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// H3a · Pick a school
export default function PickSchoolScreen() {
  const router = useRouter();
  const selectedSchool = useAppStore((s) => s.selectedSchool);
  const setSelectedSchool = useAppStore((s) => s.setSelectedSchool);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SCHOOLS;
    return SCHOOLS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.short.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q)
    );
  }, [query]);

  const handlePick = (schoolName: string) => {
    setSelectedSchool(schoolName);
    router.back();
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="选择学校" leftType="close" />
      <View style={styles.searchWrap}>
        <SearchBar
          editable
          value={query}
          onChangeText={setQuery}
          placeholder="搜索大学名称或简称..."
        />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {filtered.map((school) => {
          const isSelected = school.name === selectedSchool;
          return (
            <Pressable
              key={school.id}
              onPress={() => handlePick(school.name)}
              style={({ pressed }) => [
                styles.rowCard,
                isSelected && styles.rowCardSelected,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.badge}>
                <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
                  {school.short}
                </Text>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[Typography.titleM, { color: Colors.ink }]}>{school.name}</Text>
                <View style={styles.metaRow}>
                  <MapPin size={12} color={Colors.textTertiary} />
                  <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                    {school.location} · {school.mentorsCount} 位导师
                  </Text>
                </View>
              </View>
              {isSelected ? (
                <View style={styles.checkCircle}>
                  <Check size={16} color={Colors.ink} strokeWidth={2.6} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    gap: 10,
  },
  rowCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowCardSelected: {
    borderWidth: 2,
    borderColor: Colors.ink,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
});
