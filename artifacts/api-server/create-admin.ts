import { adminAuth } from "./src/lib/firebase";

async function createAdmin() {
  try {
    const user = await adminAuth.createUser({
      email: "tejraj487@gmail.com",
      password: "radhika",
    });
    console.log("User created:", user.uid);
  } catch (e: any) {
    if (e.code === 'auth/email-already-exists') {
      console.log("User already exists, updating password...");
      try {
        const user = await adminAuth.getUserByEmail("tejraj487@gmail.com");
        await adminAuth.updateUser(user.uid, { password: "radhika" });
        console.log("Password updated for:", user.uid);
      } catch (err) {
        console.error("Failed to update password:", err);
      }
    } else {
      console.error(e);
    }
  }
}

createAdmin();
