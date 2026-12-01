import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Send } from 'lucide-react-native';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Typography } from '../../src/theme/tokens';

// Direct chat thread
export default function ChatThreadScreen() {
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const thread = useAppStore((s) => s.chats.find((c) => c.id === threadId) || s.chats[0]);
  const sendMessage = useAppStore((s) => s.sendMessage);
  const [text, setText] = useState('');

  if (!thread) return null;

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(thread.id, text.trim());
    setText('');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title={thread.peerName} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          <Text style={[Typography.captionRegular, styles.subtitle]}>
            {thread.peerSubtitle}
          </Text>
          {thread.messages.map((m) => {
            const isMe = m.sender === 'me';
            return (
              <View
                key={m.id}
                style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubblePeer]}
              >
                <Text
                  style={[
                    Typography.bodyM,
                    { color: isMe ? Colors.white : Colors.ink },
                  ]}
                >
                  {m.text}
                </Text>
                <Text
                  style={[
                    Typography.micro,
                    {
                      color: isMe ? Colors.white60 : Colors.textTertiary,
                      alignSelf: 'flex-end',
                    },
                  ]}
                >
                  {m.time}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.composer}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="发一条消息..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.input]}
            onSubmitEditing={handleSend}
          />
          <Pressable
            onPress={handleSend}
            style={[styles.sendBtn, !text.trim() && { opacity: 0.4 }]}
          >
            <Send size={17} color={Colors.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
    gap: 10,
  },
  subtitle: {
    color: Colors.textTertiary,
    textAlign: 'center',
    marginBottom: 6,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 4,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.ink,
    borderBottomRightRadius: 6,
  },
  bubblePeer: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    borderBottomLeftRadius: 6,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.fog,
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    color: Colors.ink,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
