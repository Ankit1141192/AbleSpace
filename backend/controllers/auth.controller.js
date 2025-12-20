const AuthService = require("../services/auth.service");

exports.register = async (req, res, next) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json({
      message: "Registered",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await AuthService.login(email, password);

    res.json({
      message: "Login successful",
      token: data.token,
      user: {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email
      }
    });
  } catch (error) {
    next(error);
  }
};
