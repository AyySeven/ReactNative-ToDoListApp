import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#242424",
    paddingHorizontal: 18,
  },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 25,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#55516F",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  userName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  userEmail: {
    color: "#999999",
    fontSize: 11,
    marginTop: 3,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  heading: {
    color: "#A99BFF",
    fontSize: 32,
    fontWeight: "bold",
  },

  addListButton: {
    backgroundColor: "#34313F",
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 8,
  },

  addListText: {
    color: "#C0B5FF",
    fontSize: 12,
    fontWeight: "600",
  },

  listsContainer: {
    marginBottom: 25,
  },

  sectionLabel: {
    color: "#888888",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 12,
    letterSpacing: 1,
  },

  listButton: {
    backgroundColor: "#303030",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  selectedListButton: {
    backgroundColor: "#514B6B",
  },

  listButtonText: {
    color: "#BBBBBB",
    fontSize: 13,
  },

  selectedListText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  listCount: {
    color: "#888888",
    fontSize: 11,
  },

  tasksHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  tasksHeading: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "600",
  },

  taskCountText: {
    color: "#999999",
    fontSize: 12,
  },

  taskList: {
    paddingBottom: 15,
    flexGrow: 1,
  },

  taskCard: {
    backgroundColor: "#353535",
    minHeight: 63,
    borderRadius: 9,
    marginBottom: 9,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#999999",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  checkmark: {
    color: "#A99BFF",
    fontSize: 12,
    fontWeight: "bold",
  },

  taskTitle: {
    flex: 1,
    color: "#EEEEEE",
    fontSize: 14,
  },

  completedTask: {
    color: "#888888",
    textDecorationLine: "line-through",
  },

  starButton: {
    paddingHorizontal: 5,
  },

  star: {
    color: "#999999",
    fontSize: 21,
  },

  activeStar: {
    color: "#F5C451",
  },

  actionButton: {
    paddingHorizontal: 5,
    paddingVertical: 6,
  },

  actionText: {
    color: "#B7A9FF",
    fontSize: 10,
  },

  deleteText: {
    color: "#E58B8B",
    fontSize: 10,
  },

  emptyText: {
    color: "#999999",
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
  },

  addTaskButton: {
    height: 55,
    backgroundColor: "#353535",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    marginTop: 10,
    marginBottom: 12,
  },

  addTaskPlus: {
    color: "#A99BFF",
    fontSize: 27,
    marginRight: 14,
  },

  addTaskText: {
    color: "#B7A9FF",
    fontSize: 14,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  modalCard: {
    backgroundColor: "#353535",
    width: "100%",
    borderRadius: 12,
    padding: 22,
  },

  modalTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },

  modalInput: {
    backgroundColor: "#242424",
    borderRadius: 7,
    padding: 13,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },

  cancelButton: {
    padding: 11,
  },

  cancelText: {
    color: "#BBBBBB",
    fontSize: 13,
  },

  saveButton: {
    backgroundColor: "#7567B5",
    borderRadius: 7,
    paddingHorizontal: 22,
    paddingVertical: 11,
  },

  saveText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 13,
  },
});

export default styles;
