import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '@react-navigation/native';
import { Header, MainButton } from '../../CommonComponents';
import styles from './styles';

const STORAGE_KEY = '@CodeVerseNotes';

const Notes = props => {
  const theme = useTheme()?.colors;
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setNotes(JSON.parse(raw));
        }
      } catch (e) {
        // ignore
      }
    };
    loadNotes();
  }, []);

  const persistNotes = async next => {
    setNotes(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore
    }
  };

  const handleAdd = () => {
    if (!title.trim() && !body.trim()) {
      return;
    }
    if (editingId) {
      const updated = notes.map(n =>
        n.id === editingId
          ? { ...n, title: title.trim() || 'Untitled note', body: body.trim() }
          : n,
      );
      persistNotes(updated);
      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim() || 'Untitled note',
        body: body.trim(),
        createdAt: new Date().toISOString(),
      };
      persistNotes([newNote, ...notes]);
    }

    setTitle('');
    setBody('');
  };

  const handleDelete = id => {
    const filtered = notes.filter(n => n.id !== id);
    persistNotes(filtered);
    if (editingId === id) {
      setEditingId(null);
      setTitle('');
      setBody('');
    }
  };

  const handleEdit = item => {
    setEditingId(item.id);
    setTitle(item.title);
    setBody(item.body);
  };

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.noteCard,
          {
            backgroundColor: theme?.background,
          },
        ]}
      >
        <Text
          style={[
            styles.noteTitle,
            {
              color: theme?.textColor,
            },
          ]}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        {item.body ? (
          <Text
            style={[
              styles.noteBody,
              {
                color: theme?.lightTextColor || theme?.textColor,
              },
            ]}
            numberOfLines={2}
          >
            {item.body}
          </Text>
        ) : null}
        <View style={styles.noteActionsRow}>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Text style={[styles.actionText, { color: theme?.primary }]}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={[styles.actionText, { color: 'red' }]}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme?.fgColor }]}
      edges={['right', 'left', 'bottom']}
    >
      <Header
        navigationProp={props?.navigation}
        back={true}
        title="My Notes"
        menu={true}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.inputCard}>
          <TextInput
            style={styles.titleInput}
            placeholder="Note title"
            placeholderTextColor={theme?.lightTextColor}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.bodyInput}
            placeholder="Write your note here"
            placeholderTextColor={theme?.lightTextColor}
            value={body}
            onChangeText={setBody}
            multiline
          />
          <MainButton
            title={editingId ? 'Update note' : 'Save note'}
            buttonWidth={'60%'}
            mainButtonPress={handleAdd}
          />
        </View>

        <FlatList
          data={notes}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
          ListEmptyComponent={() => (
            <View style={styles.emptyState}>
              <Text
                style={[
                  styles.emptyText,
                  {
                    color: theme?.lightTextColor || theme?.textColor,
                  },
                ]}
              >
                No notes yet. Create your first note above.
              </Text>
            </View>
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Notes;
