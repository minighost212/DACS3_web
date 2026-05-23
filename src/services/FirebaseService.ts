import { db, auth } from "../config/firebase";
import { 
  collection, 
  getDocs, 
  getDoc,
  addDoc, 
  updateDoc,
  deleteDoc,
  doc,
  query, 
  where,
  orderBy,
  onSnapshot,
  Timestamp,
  collectionGroup,
  type DocumentData 
} from "firebase/firestore";
import { 
  signInAnonymously, 
  signInWithEmailAndPassword,
  type UserCredential 
} from "firebase/auth";

class FirebaseService {
  // Kiểm tra xem user có phải là Admin không
  async isAdmin(uid: string): Promise<boolean> {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        return userData.role === "ADMIN";
      }
      return false;
    } catch (error) {
      console.error("Lỗi khi kiểm tra quyền Admin:", error);
      return false;
    }
  }

  // Đăng nhập bằng Email/Password
  async loginWithEmail(email: string, pass: string): Promise<UserCredential> {
    try {
      return await signInWithEmailAndPassword(auth, email, pass);
    } catch (error) {
      console.error("Lỗi đăng nhập Email:", error);
      throw error;
    }
  }

  // Đăng nhập ẩn danh
  async loginAnonymously(): Promise<UserCredential> {
    try {
      return await signInAnonymously(auth);
    } catch (error) {
      console.error("Lỗi đăng nhập ẩn danh:", error);
      throw error;
    }
  }

  // Lấy toàn bộ danh sách người dùng
  async getAllUsers(): Promise<DocumentData[]> {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      return querySnapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
    } catch (error) {
      console.error("Lỗi khi lấy danh sách người dùng:", error);
      throw error;
    }
  }

  // Cập nhật thông tin người dùng
  async updateUser(userId: string, data: any): Promise<void> {
    try {
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, data);
    } catch (error) {
      console.error("Lỗi khi cập nhật người dùng:", error);
      throw error;
    }
  }

  // Xóa người dùng
  async deleteUser(userId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, "users", userId));
    } catch (error) {
      console.error("Lỗi khi xóa người dùng:", error);
      throw error;
    }
  }

  // Khóa tài khoản người dùng
  async blockUser(userId: string, isBlocked: boolean): Promise<void> {
    try {
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, { isBlocked: isBlocked });
    } catch (error) {
      console.error("Lỗi khi khóa người dùng:", error);
      throw error;
    }
  }

  // Lắng nghe tin nhắn realtime từ một người dùng
  listenToChat(userId: string, callback: (messages: any[]) => void) {
    const messagesRef = collection(db, "chats", userId, "messages");
    const q = query(messagesRef, orderBy("timestamp", "asc"));
    
    return onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(messages);
    });
  }

  // Gửi tin nhắn từ Admin
  async sendAdminMessage(userId: string, text: string): Promise<void> {
    try {
      const messagesRef = collection(db, "chats", userId, "messages");
      await addDoc(messagesRef, {
        senderId: "ADMIN",
        receiverId: userId,
        message: text,
        timestamp: Timestamp.now(),
        isFromAdmin: true
      });
    } catch (error) {
      console.error("Lỗi khi gửi tin nhắn:", error);
      throw error;
    }
  }

  // Lắng nghe xem có tin nhắn mới từ bất kỳ user nào không
  // Dùng để hiển thị badge trên card
  listenToAllChats(callback: (chatUpdates: Record<string, boolean>) => void) {
    // Sử dụng collectionGroup để lắng nghe tất cả các subcollection "messages"
    const messagesQuery = query(
      collectionGroup(db, "messages"),
      where("isFromAdmin", "==", false),
      orderBy("timestamp", "desc")
    );

    return onSnapshot(messagesQuery, (snapshot) => {
      const updates: Record<string, boolean> = {};
      
      // Lấy 20 tin nhắn gần nhất để kiểm tra
      snapshot.docs.slice(0, 20).forEach(doc => {
        const data = doc.data();
        const userId = data.senderId; // Trong logic user gửi cho admin, senderId là userId
        if (userId) {
          updates[userId] = true;
        }
      });
      
      callback(updates);
    });
  }
}

export const firebaseService = new FirebaseService();
export default firebaseService;
