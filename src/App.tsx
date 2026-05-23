import './App.css'
import { useAppViewModel } from './viewmodels/useAppViewModel'
import LoginView from './views/LoginView'
import Sidebar from './components/Sidebar/Sidebar'
import Navbar from './components/Navbar/Navbar'
import UserCard from './components/UserCard/UserCard'
import EditUserModal from './components/EditUserModal/EditUserModal'
import ChatModal from './components/ChatModal/ChatModal'
import { useState } from 'react'

function App() {
  const { 
    user, 
    loading, 
    error: appError, 
    usersList, 
    handleLogout, 
    fetchUsers,
    handleUpdateUser,
    handleDeleteUser,
    handleBlockUser,
    selectedChatUser,
    setSelectedChatUser,
    chatMessages,
    chatUpdates,
    handleOpenChat,
    handleSendMessage
  } = useAppViewModel();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const openEditModal = (user: any) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  if (!user) {
    return <LoginView />;
  }

  return (
    <div className="dashboard-container">
      <main className="main-content">
        <Navbar userName={user.email?.split('@')[0] || 'Admin'} onLogout={handleLogout} />
        
        <div className="content-body">
          <div className="page-title">
            <h1>Contacts Design</h1>
            <div className="search-box">
              <input type="text" placeholder="Search for..." />
              <button>Go!</button>
            </div>
          </div>
          
          <div className="alphabet-filter">
            A B C D E . . . W X Y Z
          </div>

          <div className="user-grid">
            {loading ? (
              <div className="loader">Đang tải danh sách người dùng...</div>
            ) : usersList.length > 0 ? (
              usersList.map((u) => (
                <UserCard 
                  key={u.id} 
                  user={u} 
                  hasNewMessage={!!chatUpdates[u.id]}
                  onUpdate={openEditModal}
                  onDelete={handleDeleteUser}
                  onBlock={handleBlockUser}
                  onChat={handleOpenChat}
                />
              ))
            ) : (
              <p>Không có dữ liệu người dùng.</p>
            )}
          </div>
          
          {appError && <p className="error-message">{appError}</p>}
          <button onClick={fetchUsers} className="btn-refresh">Làm mới dữ liệu</button>
        </div>
      </main>

      <EditUserModal 
        isOpen={isModalOpen} 
        user={editingUser} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleUpdateUser} 
      />

      <ChatModal 
        isOpen={!!selectedChatUser}
        userName={selectedChatUser?.name || ''}
        messages={chatMessages}
        onClose={() => setSelectedChatUser(null)}
        onSendMessage={handleSendMessage}
      />
    </div>
  )
}

export default App
