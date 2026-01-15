exports.sendSuccess = (
  res,
  { status = 200, resultType, data = null, message = null }
) =>
  res.status(status).json({
    success: true,
    resultType,
    data,
    message,
  });
