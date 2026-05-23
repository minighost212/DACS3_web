import React from 'react';
import './UserCard.css';
import userImg from '../../assets/user.png';

interface UserCardProps {
    user: {
        id: string;
        name: string;
        email: string;
        phoneNumber?: string;
        currentLevel?: string;
        avatarUrl?: string;
        isBlocked?: boolean;
    };
    hasNewMessage?: boolean;
    onUpdate: (user: any) => void;
    onDelete: (userId: string) => void;
    onBlock: (userId: string, currentStatus: boolean) => void;
    onChat: (user: any) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, hasNewMessage, onUpdate, onDelete, onBlock, onChat }) => {
    return (
        <div className={`user-card ${user.isBlocked ? 'blocked' : ''}`}>
            <div className="card-top">
                <p className="role">{user.currentLevel || 'Digital Strategist'}</p>
                {hasNewMessage && (
                    <div className="message-badge" title="Có tin nhắn mới">
                        <i className="fa fa-bell"></i>
                    </div>
                )}
            </div>
            
            <div className="card-body">
                <div className="user-info">
                    <h2>{user.name || 'Nicole Pearson'}</h2>
                    <p className="about"> {user.email || 'Web Designer / UI / UX'}</p>
                    <p className="contact"><i className="fa fa-building"></i> Address: </p>
                    <p className="contact"><i className="fa fa-phone"></i> Phone #: {user.phoneNumber || 'N/A'}</p>
                    {user.isBlocked && <p className="blocked-status">Tài khoản đang bị khóa</p>}
                </div>
                <div className="user-avatar">
                    <img src={user.avatarUrl || userImg} alt="avatar" />
                </div>
            </div>
            
            <div className="card-footer">
                <div className="admin-actions">
                    <button className="btn-edit" onClick={() => onUpdate(user)} title="Sửa"><i className="fa fa-edit"></i></button>
                    <button className="btn-block" onClick={() => onBlock(user.id, !!user.isBlocked)} title={user.isBlocked ? "Mở khóa" : "Khóa"}>
                        <i className={`fa ${user.isBlocked ? 'fa-unlock' : 'fa-lock'}`}></i>
                    </button>
                    <button className="btn-delete" onClick={() => onDelete(user.id)} title="Xóa"><i className="fa fa-trash"></i></button>
                </div>
                <div className="actions">
                    <button className={`btn-chat ${hasNewMessage ? 'has-new' : ''}`} onClick={() => onChat(user)}>
                        <i className="fa fa-comments-o"></i>
                        {hasNewMessage && <span className="dot"></span>}
                    </button>
                    <button className="btn-profile"><i className="fa fa-user"></i> Profile</button>
                </div>
            </div>
        </div>
    );
};

export default UserCard;
