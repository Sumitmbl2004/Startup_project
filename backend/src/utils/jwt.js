import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      isVerified: user.isVerified
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};
