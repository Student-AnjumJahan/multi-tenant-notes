import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ==================== SIGNUP ====================
export const signup = async (req, res) => {
  try {
    const { email, password, role, tenant } = req.body;

    // Check if tenant exists
    const tenantDoc = await Tenant.findOne({ slug: tenant });
    if (!tenantDoc) {
      return res.status(400).json({ message: "Invalid tenant" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
      tenant,
    });

    res.status(201).json({
      _id: user._id,
      email: user.email,
      role: user.role,
      tenant: user.tenant,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==================== LOGIN ====================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        email: user.email,
        role: user.role,
        tenant: user.tenant,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==================== LOGOUT ====================
export const logout = async (req, res) => {
  try {
    // On backend, since JWT is stateless, logout = client should just discard token
    // But we can still send a message
    res.json({ message: "Logged out successfully. Please discard the token on client side." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
