import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const COLLECTION = "tasks";

// CREATE
export async function createTask(task) {
  return await addDoc(collection(window.db, COLLECTION), task);
}

// UPDATE
export async function updateTask(id, updates) {
  return await updateDoc(doc(window.db, COLLECTION, id), updates);
}

// DELETE
export async function deleteTask(id) {
  return await deleteDoc(doc(window.db, COLLECTION, id));
}

// 🔥 REAL-TIME SUBSCRIPTION (THIS FIXES YOUR ERROR)
export function subscribeToTasks(callback) {
  const col = collection(window.db, COLLECTION);

  return onSnapshot(col, snapshot => {
    const tasks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    callback(tasks);
  });
}