
export function authorizeModification(req, res, next) {
  const { role, id } = req.user;
  const { userId } = req.params;

  // Parents can modify any user's watchlist
  if (role === "parent") {
    return next();
  }

  // Children can modify only their own watchlist
  if (
    role === "child" &&
    Number(userId) === Number(id)
  ) {
    return next();
  }

  // Reject unauthorized modifications
  return res.status(403).json({
    error: "Access denied"
  });
}
