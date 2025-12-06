const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { sendEmail } = require('../utils/email');


function signAccessToken(user) {
    return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
}

function signRefreshToken(user) {
    // for production, store refresh tokens in DB with device metadata
    return jwt.sign({ sub: user.id, t: 'refresh' }, process.env.JWT_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
}


async function register(req, res) {
    const { email, password, name } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email & password required' });
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });
    const user = await User.create({ email, passwordHash: password, name });
    // optionally send verification email
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    res.status(201).json({ user: { id: user.id, email: user.email, name: user.name, role: user.role }, accessToken, refreshToken });
}

async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email & password required' });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'invalid credentials' });
    const ok = await user.checkPassword(password);
    if (!ok) return res.status(401).json({ error: 'invalid credentials' });
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    res.json({ accessToken, refreshToken });
}


async function refreshToken(req, res) {
    const { token } = req.body;
    if (!token) return res.status(400).json({ error: 'refresh token required' });
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (payload.t !== 'refresh') throw new Error('invalid token');
        const user = await User.findByPk(payload.sub);
        if (!user) return res.status(401).json({ error: 'invalid token' });
        const accessToken = signAccessToken(user);
        const refreshToken = signRefreshToken(user);
        return res.json({ accessToken, refreshToken });
    } catch (err) {
        return res.status(401).json({ error: 'invalid or expired refresh token' });
    }
}

async function forgotPassword(req, res) {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'email required' });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(200).json({ ok: true }); // don't reveal
    const token = crypto.randomBytes(32).toString('hex');
    user.resetToken = token;
    user.resetTokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
    await user.save();
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}&id=${user.id}`;
    await sendEmail({ to: user.email, subject: 'Reset your password', text: `Reset: ${resetUrl}` });
    return res.json({ ok: true });
}


async function resetPassword(req, res) {
    const { id, token, password } = req.body;
    if (!id || !token || !password) return res.status(400).json({ error: 'missing params' });
    const user = await User.findByPk(id);
    if (!user || user.resetToken !== token || user.resetTokenExpiresAt < new Date()) return res.status(400).json({ error: 'invalid token' });
    user.passwordHash = password; // hook will hash
    user.resetToken = null;
    user.resetTokenExpiresAt = null;
    await user.save();
    return res.json({ ok: true });
}


async function me(req, res) {
    const user = await User.findByPk(req.user.sub);
    if (!user) return res.status(404).json({ error: 'not found' });
    res.json({ id: user.id, email: user.email, name: user.name, role: user.role });
}


async function logout(req, res) {
    // For stateless JWT, instruct client to delete tokens. Optionally blacklist refresh tokens.
    res.json({ ok: true });
}


module.exports = { register, login, refreshToken, forgotPassword, resetPassword, me, logout };