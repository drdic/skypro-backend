const errorHandler = (err, req, res, next) => {
  if (err.name === 'CastError') {
    return res
      .status(404)
      .json({ message: 'Сущность с указанным id не найдена' });
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(500).json({
      message: 'Ошибка валидации',
      errors,
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res
      .status(500)
      .json({ message: 'Некорректный JSON в теле запроса' });
  }

  return res.status(500).json({
    message: 'Внутренняя ошибка сервера',
    error: err.message,
  });
};

export default errorHandler;
