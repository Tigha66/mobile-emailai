import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, FlatList, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [emails, setEmails] = useState([
    { id: '1', from: 'john@company.com', subject: 'Urgent: Project deadline', preview: 'We need to finalize the...', time: '2m ago', type: 'urgent' },
    { id: '2', from: 'sarah@team.com', subject: 'Meeting request', preview: 'Can we schedule a call...', time: '1h ago', type: 'normal' },
    { id: '3', from: 'news@tech.com', subject: 'Tech Weekly Digest', preview: 'This week in AI...', time: '3h ago', type: 'newsletter' },
  ]);

  const [inputText, setInputText] = useState('');

  const getTypeColor = (type) => {
    switch(type) {
      case 'urgent': return '#ef4444';
      case 'newsletter': return '#3b82f6';
      default: return '#22c55e';
    }
  };

  const renderEmail = ({ item }) => (
    <TouchableOpacity style={styles.emailCard}>
      <View style={[styles.typeIndicator, { backgroundColor: getTypeColor(item.type) }]} />
      <View style={styles.emailContent}>
        <Text style={styles.emailFrom}>{item.from}</Text>
        <Text style={styles.emailSubject}>{item.subject}</Text>
        <Text style={styles.emailPreview}>{item.preview}</Text>
        <Text style={styles.emailTime}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📧 EmailAI</Text>
        <View style={styles.headerRight}>
          <Text style={styles.creditCount}>47/50</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="pencil" size={20} color="#fff" />
          <Text style={styles.actionText}>Draft</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="list" size={20} color="#fff" />
          <Text style={styles.actionText}>Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="calendar" size={20} color="#fff" />
          <Text style={styles.actionText}>Schedule</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="pricetag" size={20} color="#fff" />
          <Text style={styles.actionText}>Categorize</Text>
        </TouchableOpacity>
      </View>

      {/* Email List */}
      <Text style={styles.sectionTitle}>Inbox</Text>
      <FlatList
        data={emails}
        keyExtractor={item => item.id}
        renderItem={renderEmail}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />

      {/* Compose Bar */}
      <View style={styles.composeBar}>
        <TextInput 
          style={styles.composeInput}
          placeholder="Ask AI to draft reply..."
          placeholderTextColor="#666"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.sendBtn}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Bottom Tab */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="mail" size={24} color="#3b82f6" />
          <Text style={[styles.tabText, { color: '#3b82f6' }]}>Inbox</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="sparkles" size={24} color="#666" />
          <Text style={styles.tabText}>AI</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="person" size={24} color="#666" />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  creditCount: {
    color: '#888',
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 11,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    paddingHorizontal: 16,
    marginTop: 8,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  emailCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  typeIndicator: {
    width: 4,
  },
  emailContent: {
    flex: 1,
    padding: 12,
  },
  emailFrom: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  emailSubject: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 2,
  },
  emailPreview: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
  emailTime: {
    color: '#444',
    fontSize: 11,
    marginTop: 4,
  },
  composeBar: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
  },
  composeInput: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#fff',
    marginRight: 8,
  },
  sendBtn: {
    backgroundColor: '#3b82f6',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#222',
    paddingBottom: 20,
    paddingTop: 8,
    backgroundColor: '#0a0a0f',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  tabText: {
    color: '#666',
    fontSize: 11,
    marginTop: 4,
  },
});
