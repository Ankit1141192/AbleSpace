const AuthService = require("../services/auth.service");

exports.register = async (req, res) => {
  const user = await AuthService.register(req.body);
  res.status(201).json({ message: "Registered", user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const data = await AuthService.login(email, password);
  res.json(data);
};
