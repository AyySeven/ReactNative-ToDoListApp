import { useState } from "react";

import {
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../store/store";

import {
    addList,
    addTask,
    deleteTask,
    toggleCompleted,
    toggleImportant,
    updateTask,
} from "../store/tasksSlice";

import type { Task } from "../store/tasksSlice";

import styles from "./styles/tasksStyles";

export default function TasksScreen() {
  // 1. Connect to Redux
  const dispatch = useDispatch<AppDispatch>();

  // Get lists and tasks from Redux
  const lists = useSelector((state: RootState) => state.tasks.lists);
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  // 2. Currently selected list
  const [selectedListId, setSelectedListId] = useState("3");

  // Get selected list name
  const selectedList =
    lists.find((list) => list.id === selectedListId)?.name ?? "";

  // 3. Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<"task" | "list">("task");
  const [inputText, setInputText] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // 4. Get tasks belonging to the selected list
  const filteredTasks = tasks.filter((task) => task.listId === selectedListId);

  // 5. Open Add Task modal
  const openAddTask = () => {
    setModalType("task");
    setInputText("");
    setEditingTaskId(null);
    setModalVisible(true);
  };

  // 6. Open Edit Task modal
  const openEditTask = (task: Task) => {
    setModalType("task");
    setInputText(task.title);
    setEditingTaskId(task.id);
    setModalVisible(true);
  };

  // 7. Open Add List modal
  const openAddList = () => {
    setModalType("list");
    setInputText("");
    setEditingTaskId(null);
    setModalVisible(true);
  };

  // 8. Save task or list
  const handleSave = () => {
    const trimmedText = inputText.trim();

    if (!trimmedText) {
      Alert.alert("Error", "Please enter a name.");
      return;
    }

    // Create a new list
    if (modalType === "list") {
      // Prevent duplicate list names
      if (
        lists.some(
          (list) => list.name.toLowerCase() === trimmedText.toLowerCase(),
        )
      ) {
        Alert.alert("Error", "This list already exists.");
        return;
      }

      const newList = {
        id: Date.now().toString(),
        name: trimmedText,
      };

      dispatch(addList(newList));

      // Automatically open the newly created list
      setSelectedListId(newList.id);
    } else {
      // Edit existing task
      if (editingTaskId) {
        dispatch(
          updateTask({
            id: editingTaskId,
            title: trimmedText,
          }),
        );
      } else {
        // Create new task
        const newTask: Task = {
          id: Date.now().toString(),
          title: trimmedText,
          completed: false,
          important: false,
          listId: selectedListId,
        };

        dispatch(addTask(newTask));
      }
    }

    setModalVisible(false);
    setInputText("");
    setEditingTaskId(null);
  };

  // 9. Complete or uncomplete a task
  const handleToggleCompleted = (id: string) => {
    dispatch(toggleCompleted(id));
  };

  // 10. Mark or unmark a task as important
  const handleToggleImportant = (id: string) => {
    dispatch(toggleImportant(id));
  };

  // 11. Delete a task
  const handleDeleteTask = (id: string) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          dispatch(deleteTask(id));
        },
      },
    ]);
  };

  // 12. Render individual task
  const renderTask = ({ item }: { item: Task }) => {
    return (
      <View style={styles.taskCard}>
        {/* Completion Checkbox */}
        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => handleToggleCompleted(item.id)}
        >
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        {/* Task Name */}
        <Text
          style={[styles.taskTitle, item.completed && styles.completedTask]}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        {/* Important Star */}
        <TouchableOpacity
          style={styles.starButton}
          onPress={() => handleToggleImportant(item.id)}
        >
          <Text style={[styles.star, item.important && styles.activeStar]}>
            {item.important ? "★" : "☆"}
          </Text>
        </TouchableOpacity>

        {/* Edit Button */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => openEditTask(item)}
        >
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        {/* Delete Button */}
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleDeleteTask(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // Main Screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* User Profile */}
      <View style={styles.profileContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>

        <View>
          <Text style={styles.userName}>Ahmed Elsayed</Text>
          <Text style={styles.userEmail}>Welcome back!</Text>
        </View>
      </View>

      {/* Selected List Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>{selectedList}</Text>

        <TouchableOpacity style={styles.addListButton} onPress={openAddList}>
          <Text style={styles.addListText}>+ New List</Text>
        </TouchableOpacity>
      </View>

      {/* User-Created Lists */}
      <View style={styles.listsContainer}>
        <Text style={styles.sectionLabel}>MY LISTS</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {lists.map((list) => {
            const isSelected = selectedListId === list.id;

            const taskCount = tasks.filter(
              (task) => task.listId === list.id,
            ).length;

            return (
              <TouchableOpacity
                key={list.id}
                style={[
                  styles.listButton,
                  isSelected && styles.selectedListButton,
                ]}
                onPress={() => setSelectedListId(list.id)}
              >
                <Text
                  style={[
                    styles.listButtonText,
                    isSelected && styles.selectedListText,
                  ]}
                >
                  {list.name}
                </Text>

                <Text
                  style={[
                    styles.listCount,
                    isSelected && styles.selectedListText,
                  ]}
                >
                  {taskCount}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Tasks Heading */}
      <View style={styles.tasksHeader}>
        <Text style={styles.tasksHeading}>Tasks</Text>

        <Text style={styles.taskCountText}>{filteredTasks.length} tasks</Text>
      </View>

      {/* Scrollable Tasks */}
      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.taskList}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks yet. Add your first task!
          </Text>
        }
      />

      {/* Add Task Button */}
      <TouchableOpacity
        style={styles.addTaskButton}
        onPress={openAddTask}
        activeOpacity={0.8}
      >
        <Text style={styles.addTaskPlus}>+</Text>
        <Text style={styles.addTaskText}>Add a Task</Text>
      </TouchableOpacity>

      {/* Add / Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {modalType === "list"
                ? "Create New List"
                : editingTaskId
                  ? "Edit Task"
                  : "Add a Task"}
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder={
                modalType === "list" ? "Enter list name" : "Enter task name"
              }
              placeholderTextColor="#888888"
              value={inputText}
              onChangeText={setInputText}
              autoFocus
              onSubmitEditing={handleSave}
              returnKeyType="done"
            />

            {/* Modal Buttons */}
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
