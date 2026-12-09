import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const productsCol = collection(db, "products");
const reelsCol = collection(db, "reels");

// --- ÜRÜNLER ---
export async function fetchProducts() {
  const q = query(productsCol, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchProductById(id) {
  const snap = await getDoc(doc(db, "products", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createProduct(payload) {
  const docRef = await addDoc(productsCol, {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateProduct(id, payload) {
  await updateDoc(doc(db, "products", id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProduct(id) {
  await deleteDoc(doc(db, "products", id));
}

// --- REELS / VİDEOLAR ---
export async function fetchReels() {
  const q = query(reelsCol, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createReel(payload) {
  const docRef = await addDoc(reelsCol, {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateReel(id, payload) {
  await updateDoc(doc(db, "reels", id), {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteReel(id) {
  await deleteDoc(doc(db, "reels", id));
}