import React, { useState, useEffect, useRef } from 'react';
import './ChatModal.css';

interface Message {
    id: string;
    senderId: string;
    message: string;
    timestamp: any;
    isFromAdmin: boolean;
}

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    userName: string;
    messages: Message[];
    onSendMessage: (text: string) => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, userName, messages, onSendMessage }) => {
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    if (!isOpen) return null;

    const handleSend = () => {
        if (inputText.trim()) {
            onSendMessage(inputText);
            setInputText('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    const formatTime = (timestamp: any) => {
        if (!timestamp) return "";
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="chat-modal-overlay">
            <div className="chat-modal-container">
                <div className="chat-header">
                    <div className="user-info-header">
                        <div className="status-dot online"></div>
                        <h3>Chat với {userName}</h3>
                    </div>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="chat-messages">
                    {messages.length === 0 ? (
                        <div className="no-messages">Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện!</div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} className={`message-wrapper ${msg.isFromAdmin ? 'admin' : 'user'}`}>
                                <div className="message-bubble">
                                    <p className="message-text">{msg.message}</p>
                                    <span className="message-time">{formatTime(msg.timestamp)}</span>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-area">
                    <input
                        type="text"
                        placeholder="Nhập tin nhắn..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button className="send-btn" onClick={handleSend} disabled={!inputText.trim()}>
                        <i className="fa fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatModal;
