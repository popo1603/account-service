const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load environment variables
const envRoot = path.join(__dirname, '.env');
const envSrc = path.join(__dirname, 'src', '.env');
if (fs.existsSync(envRoot)) {
	dotenv.config({ path: envRoot });
} else if (fs.existsSync(envSrc)) {
	dotenv.config({ path: envSrc });
} else {
	dotenv.config();
}

const app = express();

// ============ CORS Configuration ============
app.use(cors({ 
	origin: ['http://localhost:8080', 'http://127.0.0.1:8080', 'http://localhost:3000'],
	credentials: true,
	methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

// ============ Middleware ============
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// ============ Determine client path ============
// Tìm thư mục account-client trong cùng thư mục với server.js
const clientPath = path.join(__dirname, 'account-client');

// Log để debug
console.log('Current directory:', __dirname);
console.log('Looking for client files at:', clientPath);

// Kiểm tra và tạo thư mục nếu chưa có
if (!fs.existsSync(clientPath)) {
	console.log('Creating account-client folder structure...');
	fs.mkdirSync(path.join(clientPath, 'user'), { recursive: true });
	fs.mkdirSync(path.join(clientPath, 'admin'), { recursive: true });
	console.log('✅ Folders created at:', clientPath);
}

// Serve static files
app.use('/assets', express.static(path.join(clientPath, 'assets')));
app.use('/public', express.static(path.join(clientPath, 'public')));

// ============ Helper function to serve HTML ============
function serveHTMLFile(filePath, res, fallbackTitle = 'Page') {
	if (fs.existsSync(filePath)) {
		res.sendFile(filePath);
	} else {
		// Return helpful error page instead of just error message
		res.status(404).send(`
			<!DOCTYPE html>
			<html>
			<head>
				<title>File Not Found</title>
				<style>
					body {
						font-family: Arial, sans-serif;
						max-width: 800px;
						margin: 50px auto;
						padding: 20px;
						background: #f5f5f5;
					}
					.error-box {
						background: white;
						padding: 30px;
						border-radius: 10px;
						box-shadow: 0 2px 10px rgba(0,0,0,0.1);
					}
					h1 { color: #e74c3c; }
					.path { 
						background: #f8f9fa; 
						padding: 10px; 
						border-radius: 5px;
						font-family: monospace;
						word-break: break-all;
					}
					.suggestion {
						background: #fff3cd;
						border-left: 4px solid #ffc107;
						padding: 15px;
						margin: 20px 0;
					}
					a {
						display: inline-block;
						margin-top: 20px;
						padding: 10px 20px;
						background: #667eea;
						color: white;
						text-decoration: none;
						border-radius: 5px;
					}
					a:hover { background: #5568d3; }
				</style>
			</head>
			<body>
				<div class="error-box">
					<h1>❌ File Not Found</h1>
					<p><strong>Missing file:</strong></p>
					<div class="path">${filePath}</div>
					
					<div class="suggestion">
						<strong>💡 Giải pháp:</strong>
						<ol>
							<li>Tạo file HTML này trong thư mục <code>account-client</code></li>
							<li>Hoặc copy file HTML từ artifacts vào đúng vị trí</li>
							<li>Đảm bảo cấu trúc thư mục: <code>account-client/user/${path.basename(filePath)}</code></li>
						</ol>
					</div>
					
					<a href="/">← Quay về trang chủ</a>
				</div>
			</body>
			</html>
		`);
	}
}

// ============ HTML Routes ============
app.get('/', (req, res) => {
	res.send(`
		<!DOCTYPE html>
		<html>
		<head>
			<meta charset="UTF-8">
			<title>Account Service</title>
			<style>
				* { margin: 0; padding: 0; box-sizing: border-box; }
				body { 
					font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					min-height: 100vh;
					display: flex;
					align-items: center;
					justify-content: center;
					padding: 20px;
				}
				.container {
					background: white;
					border-radius: 20px;
					padding: 40px;
					max-width: 600px;
					width: 100%;
					box-shadow: 0 20px 60px rgba(0,0,0,0.3);
				}
				h1 { 
					color: #667eea; 
					margin-bottom: 10px;
					font-size: 2.5rem;
				}
				.subtitle {
					color: #666;
					margin-bottom: 30px;
					font-size: 1.1rem;
				}
				.status {
					background: #d4edda;
					color: #155724;
					padding: 15px;
					border-radius: 10px;
					margin-bottom: 30px;
					border-left: 4px solid #28a745;
				}
				.links { 
					display: grid; 
					gap: 12px; 
				}
				a { 
					display: flex;
					align-items: center;
					gap: 15px;
					padding: 18px 20px;
					background: #f8f9fa;
					text-decoration: none;
					color: #333;
					border-radius: 12px;
					transition: all 0.3s;
					border: 2px solid transparent;
					font-weight: 500;
				}
				a:hover { 
					background: #667eea;
					color: white;
					transform: translateX(5px);
					border-color: #667eea;
				}
				.icon {
					font-size: 1.5rem;
					width: 30px;
					text-align: center;
				}
				.section-title {
					color: #667eea;
					font-size: 1.2rem;
					margin: 25px 0 15px 0;
					font-weight: 600;
				}
			</style>
		</head>
		<body>
			<div class="container">
				<h1>🚀 Account Service</h1>
				<p class="subtitle">Backend đang chạy thành công!</p>
				
				<div class="status">
					✅ Server running at: <strong>http://localhost:${PORT}</strong>
				</div>

				<div class="section-title">👥 User Pages</div>
				<div class="links">
					<a href="/user/login">
						<span class="icon">🔐</span>
						<span>Đăng nhập User</span>
					</a>
					<a href="/user/register">
						<span class="icon">📝</span>
						<span>Đăng ký User</span>
					</a>
					<a href="/user/profile">
						<span class="icon">👤</span>
						<span>Thông tin cá nhân</span>
					</a>
				</div>

				<div class="section-title">🔐 Admin Pages</div>
				<div class="links">
					<a href="/admin/account/login">
						<span class="icon">🛡️</span>
						<span>Đăng nhập Admin</span>
					</a>
					<a href="/admin/user/list">
						<span class="icon">📊</span>
						<span>Quản lý User</span>
					</a>
				</div>

				<div class="section-title">⚙️ System</div>
				<div class="links">
					<a href="/health">
						<span class="icon">💚</span>
						<span>Health Check</span>
					</a>
				</div>
			</div>
		</body>
		</html>
	`);
});

// Health check
app.get('/health', (req, res) => {
	res.json({ 
		status: 'ok',
		timestamp: new Date().toISOString(),
		database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
		clientPath: clientPath,
		filesExist: {
			userLogin: fs.existsSync(path.join(clientPath, 'user', 'login.html')),
			userRegister: fs.existsSync(path.join(clientPath, 'user', 'register.html')),
			userProfile: fs.existsSync(path.join(clientPath, 'user', 'profile.html')),
			adminLogin: fs.existsSync(path.join(clientPath, 'admin', 'login.html'))
		}
	});
});

// ============ API Routes ============
try {
	const adminAccountRoutes = require('./src/routes/admin/account.route');
	const adminUserRoutes = require('./src/routes/admin/user.route');
	app.use('/api/admin/account', adminAccountRoutes);
	app.use('/api/admin/user', adminUserRoutes);
	console.log('✅ Admin API routes mounted');
} catch (err) {
	console.warn('⚠️  Admin routes not mounted:', err.message);
}

try {
	const clientUserRoutes = require('./src/routes/client/user.route');
	app.use('/api/client/user', clientUserRoutes);
	console.log('✅ Client API routes mounted');
} catch (err) {
	console.warn('⚠️  Client routes not mounted:', err.message);
}

// ============ User HTML Pages ============
app.get('/user/login', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'login.html'), res, 'User Login');
});

app.get('/user/register', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'register.html'), res, 'User Register');
});

app.get('/user/profile', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'profile.html'), res, 'User Profile');
});

app.get('/user/forgot-password', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'forgot-password.html'), res, 'Forgot Password');
});

app.get('/user/otp-password', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'otp-password.html'), res, 'OTP Verification');
});

app.get('/user/reset-password', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'user', 'reset-password.html'), res, 'Reset Password');
});

// ============ Admin HTML Pages ============
app.get('/admin/account/login', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'admin', 'login.html'), res, 'Admin Login');
});

app.get('/admin/account/register', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'admin', 'register.html'), res, 'Admin Register');
});

app.get('/admin/user/list', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'admin', 'user-list.html'), res, 'User Management');
});

app.get('/admin/dashboard', (req, res) => {
	serveHTMLFile(path.join(clientPath, 'admin', 'dashboard.html'), res, 'Admin Dashboard');
});

// ============ Error Handler ============
app.use((err, req, res, next) => {
	console.error('Error:', err);
	res.status(500).json({ 
		code: 'error', 
		message: 'Internal server error',
		details: process.env.NODE_ENV === 'development' ? err.message : undefined
	});
});

// 404 handler
app.use((req, res) => {
	res.status(404).json({ 
		code: 'error', 
		message: 'Route not found',
		path: req.path
	});
});

const PORT = process.env.PORT || 3000;
const database = require('./config/database');

// ============ Start Server ============
const start = async () => {
	try {
		await database.connect();

		app.listen(PORT, () => {
			console.log('\n' + '='.repeat(60));
			console.log('🚀 Account Service Started Successfully!');
			console.log('='.repeat(60));
			console.log(`📍 Server URL: http://localhost:${PORT}`);
			console.log(`📁 Client Path: ${clientPath}`);
			console.log(`💾 Database: ${mongoose.connection.readyState === 1 ? 'Connected ✅' : 'Disconnected ❌'}`);
			console.log('\n📱 User Pages:');
			console.log(`   http://localhost:${PORT}/user/login`);
			console.log(`   http://localhost:${PORT}/user/register`);
			console.log(`   http://localhost:${PORT}/user/profile`);
			console.log('\n🔐 Admin Pages:');
			console.log(`   http://localhost:${PORT}/admin/account/login`);
			console.log(`   http://localhost:${PORT}/admin/user/list`);
			console.log('\n📡 API Base:');
			console.log(`   http://localhost:${PORT}/api/client/user/*`);
			console.log(`   http://localhost:${PORT}/api/admin/*`);
			console.log('\n💡 Tip: Chạy health check để xem file nào đã có');
			console.log(`   http://localhost:${PORT}/health`);
			console.log('='.repeat(60) + '\n');
		});
	} catch (error) {
		console.error('❌ Failed to start server:', error);
		process.exit(1);
	}
};

start();