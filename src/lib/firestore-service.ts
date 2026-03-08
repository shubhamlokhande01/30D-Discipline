import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { TrackerState } from "./tracker-data";

const getTrackerRef = (uid: string) =>
    doc(db, "users", uid, "tracker", "state");

/**
 * Load tracker state for the signed-in user from Firestore.
 * Returns null if no document exists yet.
 */
export async function loadUserState(uid: string): Promise<TrackerState | null> {
    try {
        const snap = await getDoc(getTrackerRef(uid));
        if (snap.exists()) return snap.data() as TrackerState;
        return null;
    } catch (err) {
        console.error("Firestore load error:", err);
        return null;
    }
}

/**
 * Save/merge tracker state for the signed-in user to Firestore.
 */
export async function saveUserState(uid: string, state: TrackerState): Promise<void> {
    try {
        await setDoc(getTrackerRef(uid), state, { merge: true });
    } catch (err) {
        console.error("Firestore save error:", err);
    }
}
