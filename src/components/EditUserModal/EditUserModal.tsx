import React, { useState, useEffect } from 'react';
import './EditUserModal.css';

interface EditUserModalProps {
    isOpen: boolean;
    user: any;
    onClose: () => void;
    onSave: (userId: string, data: any) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ isOpen, user, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        currentLevel: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                phoneNumber: user.phoneNumber || '',
                currentLevel: user.currentLevel || ''
            });
        }
    }, [user]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(user.id, formData);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Chỉnh sửa thông tin người dùng</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Họ tên</label>
                        <input 
                            type="text" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder="Nhập họ tên"
                        />
                    </div>
                    <div className="form-group">
                        <label>Số điện thoại</label>
                        <input 
                            type="text" 
                            value={formData.phoneNumber} 
                            onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                            placeholder="Nhập số điện thoại"
                        />
                    </div>
                    <div className="form-group">
                        <label>Cấp độ (Level)</label>
                        <input 
                            type="text" 
                            value={formData.currentLevel} 
                            onChange={(e) => setFormData({...formData, currentLevel: e.target.value})}
                            placeholder="Ví dụ: N5, N4..."
                        />
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn-cancel" onClick={onClose}>Hủy</button>
                        <button type="submit" className="btn-save">Lưu thay đổi</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditUserModal;
