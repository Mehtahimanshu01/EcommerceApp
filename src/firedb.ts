import { getFirestore, CollectionReference, DocumentData } from "firebase/firestore";
import { collection, addDoc, getDocs, doc, deleteDoc, query, where } from "firebase/firestore";
import { initializeApp } from "firebase/app";

// Initialize Firebase
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

// Type for product documents
interface ProductDoc extends DocumentData {
  productId: string;
}

export default async function savedTheItem(asinId: string): Promise<void> {
  try {
    const docRef = await addDoc(collection(firestore, "savedItems"), {
      productId: asinId,
    });

    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

export async function getTheSavedItem() {
  const productArray = await getDocs(collection(firestore, "savedItems"));
  const res = productArray.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  return res;
}

export async function cartTheItem(asinId: string): Promise<void> {
  try {
    const docRef = await addDoc(collection(firestore, "cartItems"), {
      productId: asinId,
    });

    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

export async function getTheCartItem() {
  const productArray = await getDocs(collection(firestore, "cartItems"));
  const res = productArray.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  return res;
}
export async function removeCartProduct(asinId: string): Promise<void> {
  try {
    const q = query(collection(firestore, "cartItems"), where("productId", "==", asinId));
    const querySnapshot = await getDocs(q);

    querySnapshot.forEach(async (document) => {
      const docRef = doc(firestore, "cartItems", document.id);
      await deleteDoc(docRef);
      console.log(`Deleted doc with ID: ${document.id}`);
    });

  } catch (error) {
    console.error("Error removing product:", error);
  }
}
