const collectionName = "tasks";

export async function createTask(task) {
  const { addDoc, collection } = await import(
    "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"
  );

  return addDoc(collection(window.db, collectionName), task);
}

export async function getTasks() {
  const { getDocs, collection } = await import(
    "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"
  );

  const snapshot = await getDocs(collection(window.db, collectionName));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

export async function updateTask(id, updates) {
  const { doc, updateDoc } = await import(
    "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"
  );

  const ref = doc(window.db, collectionName, id);
  return updateDoc(ref, updates);
}

export async function deleteTask(id) {
  const { doc, deleteDoc } = await import(
    "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"
  );

  const ref = doc(window.db, collectionName, id);
  return deleteDoc(ref);
}