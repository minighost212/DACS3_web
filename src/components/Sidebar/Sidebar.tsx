import React from 'react';
import './Sidebar.css';
import userImg from '../../assets/user.png';

interface SidebarProps {
    userName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ userName }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <i className="fa fa-paw"></i> <span>Gentelella Alela!</span>
                </div>
            </div>
            
            <div className="profile-quick-info">
                <div className="profile-pic">
                    <img src={userImg} alt="profile" />
                </div>
                <div className="profile-info">
                    <span>Welcome,</span>
                    <h2>{userName}</h2>
                </div>
            </div>

            <div className="sidebar-menu">
                <h3>GENERAL</h3>
                <ul>
                    <li className="active"><i className="fa fa-home"></i> Home <span className="arrow"></span></li>
                    <li><i className="fa fa-edit"></i> Forms <span className="arrow"></span></li>
                </ul>
                
                <h3>LIVE ON</h3>
                <ul>
                    <li><i className="fa fa-bug"></i> Additional Pages <span className="arrow"></span></li>
                    <li><i className="fa fa-shopping-cart"></i> E-commerce</li>
                    <li><i className="fa fa-location-arrow"></i> Projects</li>
                </ul>
            </div>
            
            <div className="sidebar-footer">
                <i className="fa fa-cog"></i>
                <i className="fa fa-arrows-alt"></i>
                <i className="fa fa-eye-slash"></i>
                <i className="fa fa-power-off"></i>
            </div>
        </div>
    );
};

export default Sidebar;
