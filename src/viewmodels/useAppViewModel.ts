import { useState, useEffect } from "react";
import { firebaseService } from "../services/FirebaseService";
import type { User } from "firebase/auth";
import { auth } from "../config/firebase";

export const useAppViewModel = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [selectedChatUser, setSelectedChatUser] = useState<any | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [chatUpdates, setChatUpdates] = useState<Record<string, boolean>>({});

  // Lắng nghe trạng thái đăng nhập
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setLoading(true);
      if (currentUser) {
        const adminStatus = await firebaseService.isAdmin(currentUser.uid);
        if (adminStatus) {
          setUser(currentUser);
          setIsAdmin(true);
          fetchUsers();
          
          // Lắng nghe thông báo tin nhắn mới
          const chatUnsubscribe = firebaseService.listenToAllChats((updates) => {
            setChatUpdates(updates);
          });

          return () => chatUnsubscribe();
        } else {
          // Nếu không phải admin, tự động đăng xuất và báo lỗi
          await auth.signOut();
          setUser(null);
          setIsAdmin(false);
          setError("Tài khoản của bạn không có quyền truy cập Admin!");
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Lắng nghe tin nhắn từ user được chọn
  useEffect(() => {
    if (selectedChatUser) {
      const unsubscribe = firebaseService.listenToChat(selectedChatUser.id, (messages) => {
        setChatMessages(messages);
        
        // Khi mở chat, xóa thông báo tin nhắn mới
        if (chatUpdates[selectedChatUser.id]) {
          setChatUpdates(prev => {
            const newUpdates = { ...prev };
            delete newUpdates[selectedChatUser.id];
            return newUpdates;
          });
        }
      });
      return () => unsubscribe();
    } else {
      setChatMessages([]);
    }
  }, [selectedChatUser]);

  // Đăng nhập bằng Email
  const handleLoginWithEmail = async (email: string, pass: string) => {
    setLoading(true);
    setError(null);
    try {
      await firebaseService.loginWithEmail(email, pass);
    } catch (err: any) {
      setError("Lỗi đăng nhập: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Đăng nhập ẩn danh
  const handleLoginAnonymously = async () => {
    setLoading(true);
    setError(null);
    try {
      await firebaseService.loginAnonymously();
    } catch (err: any) {
      setError("Không thể đăng nhập ẩn danh: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Đăng xuất
  const handleLogout = async () => {
    try {
      await auth.signOut();
      setUsersList([]);
    } catch (err: any) {
      setError("Lỗi khi đăng xuất: " + err.message);
    }
  };

  // Lấy danh sách tất cả người dùng từ Firestore
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await firebaseService.getAllUsers();
      setUsersList(result);
    } catch (err: any) {
      setError("Lỗi khi tải danh sách người dùng: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Sửa thông tin người dùng
  const handleUpdateUser = async (userId: string, data: any) => {
    setLoading(true);
    try {
      await firebaseService.updateUser(userId, data);
      await fetchUsers(); // Tải lại danh sách
    } catch (err: any) {
      setError("Lỗi khi cập nhật người dùng: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Xóa người dùng
  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) return;
    setLoading(true);
    try {
      await firebaseService.deleteUser(userId);
      await fetchUsers();
    } catch (err: any) {
      setError("Lỗi khi xóa người dùng: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Khóa/Mở khóa tài khoản
  const handleBlockUser = async (userId: string, currentStatus: boolean) => {
    const action = currentStatus ? "mở khóa" : "khóa";
    if (!window.confirm(`Bạn có chắc chắn muốn ${action} người dùng này?`)) return;
    setLoading(true);
    try {
      await firebaseService.blockUser(userId, !currentStatus);
      await fetchUsers();
    } catch (err: any) {
      setError(`Lỗi khi ${action} người dùng: ` + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Mở chat với người dùng
  const handleOpenChat = (user: any) => {
    setSelectedChatUser(user);
  };

  // Gửi tin nhắn
  const handleSendMessage = async (text: string) => {
    if (!selectedChatUser) return;
    try {
      await firebaseService.sendAdminMessage(selectedChatUser.id, text);
    } catch (err: any) {
      setError("Không thể gửi tin nhắn: " + err.message);
    }
  };

  return {
    user,
    loading,
    error,
    usersList,
    handleLoginWithEmail,
    handleLoginAnonymously,
    handleLogout,
    fetchUsers,
    handleUpdateUser,
    handleDeleteUser,
    handleBlockUser,
    isAdmin,
    selectedChatUser,
    setSelectedChatUser,
    chatMessages,
    chatUpdates,
    handleOpenChat,
    handleSendMessage
  };
};
