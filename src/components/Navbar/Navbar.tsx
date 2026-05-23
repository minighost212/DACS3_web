import React from 'react';
import './Navbar.css';
import userImg from '../../assets/user.png';

interface NavbarProps {
    userName: string;
    onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ userName, onLogout }) => {
    return (
        <nav className="top-navbar">
            <div className="nav-left">
                <div className="logo-text">
                    <i className="fa fa-paw"></i> <span>Gentelella</span>
                </div>
                <div className="nav-links">
                    <div className="nav-link-item active">
                        <i className="fa fa-user"></i> <span>User</span>
                    </div>
                    <div className="nav-link-item">
                        <i className="fa fa-envelope-o"></i> <span>Góp ý</span>
                    </div>
                </div>
            </div>
            
            <div className="nav-menu">
                <div className="nav-item user-profile">
                    <img src={userImg} alt="user" />
                    <span>{userName}</span>
                    <i className="fa fa-angle-down"></i>
                    <div className="dropdown">
                        <button onClick={onLogout}>Đăng xuất</button>
                    </div>
                </div>
                
                <div className="nav-item notifications">
                    <i className="fa fa-envelope-o"></i>
                    <span className="badge">6</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
