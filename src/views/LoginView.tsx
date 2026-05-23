import React from 'react';
import './LoginView.css';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';

// Import images
import leaf01 from '../assets/login/leaf_01.png';
import leaf02 from '../assets/login/leaf_02.png';
import leaf03 from '../assets/login/leaf_03.png';
import leaf04 from '../assets/login/leaf_04.png';
import bgImg from '../assets/login/bg.jpg';
import girlImg from '../assets/login/girl.png';
import treesImg from '../assets/login/trees.png';

const LoginView: React.FC = () => {
    const { credentials, loading, error, handleInputChange, handleLogin, handleLoginAnonymously } = useLoginViewModel();

    return (
        <section className="login-section">
            <div className="leaves">
                <div className="set">
                    <div><img src={leaf01} alt="leaf 01" /></div>
                    <div><img src={leaf02} alt="leaf 02" /></div>
                    <div><img src={leaf03} alt="leaf 03" /></div>
                    <div><img src={leaf04} alt="leaf 04" /></div>
                    <div><img src={leaf01} alt="leaf 01" /></div>
                    <div><img src={leaf02} alt="leaf 02" /></div>
                    <div><img src={leaf03} alt="leaf 03" /></div>
                    <div><img src={leaf04} alt="leaf 04" /></div>
                </div>
            </div>
            <img src={bgImg} className="bg" alt="background" />
            <img src={girlImg} className="girl" alt="girl" />
            <img src={treesImg} className="trees" alt="trees" />

            <div className="login-container">
                <h2>Sign In</h2>
                {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
                <form onSubmit={handleLogin}>
                    <div className="inputBox">
                        <input
                            type="text"
                            name="username"
                            placeholder="Email Admin"
                            value={credentials.username}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="inputBox">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={credentials.password}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="inputBox">
                        <input type="submit" value={loading ? "Đang xử lý..." : "Login"} id="btn" disabled={loading} />
                    </div>
                </form>
                <div className="group">
                    <a href="#" onClick={(e) => { e.preventDefault(); handleLoginAnonymously(); }}>Dùng thử ẩn danh</a>
                    <a href="#">Signup</a>
                </div>
            </div>
        </section>
    );
};

export default LoginView;
