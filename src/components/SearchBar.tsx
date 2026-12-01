import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { Colors, Typography } from '../theme/tokens';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
  onPress?: () => void;
  editable?: boolean;
  autoFocus?: boolean;
  style?: ViewStyle;
}

export function SearchBar({
  placeholder = '搜索院校、专业、学长学姐或帖子',
  value,
  onChangeText,
  onSubmitEditing,
  onPress,
  editable = false,
  autoFocus = false,
  style,
}: SearchBarProps) {
  if (!editable) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.bar, pressed && styles.pressed, style]}
      >
        <Text numberOfLines={1} style={[Typography.bodyM, styles.placeholder]}>
          {value || placeholder}
        </Text>
        <View style={styles.searchBtn}>
          <Search size={18} color={Colors.white} strokeWidth={2} />
        </View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.bar, style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={Colors.textTertiary}
        autoFocus={autoFocus}
        returnKeyType="search"
        style={[Typography.bodyM, styles.input]}
      />
      {value ? (
        <Pressable onPress={() => onChangeText?.('')} style={styles.clearBtn}>
          <X size={16} color={Colors.textSecondary} />
        </Pressable>
      ) : null}
      <Pressable onPress={onSubmitEditing} style={styles.searchBtn}>
        <Search size={18} color={Colors.white} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 6,
    gap: 8,
  },
  placeholder: {
    flex: 1,
    color: Colors.textTertiary,
  },
  input: {
    flex: 1,
    color: Colors.ink,
    paddingVertical: 0,
  },
  clearBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.page,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
});
