const cors = (req, res, next) => {
  const origin = req.headers.origin;

  if (
    origin &&
    (origin.startsWith('http://localhost') ||
      origin.startsWith('http://127.0.0.1') ||
      origin.startsWith('https://localhost') ||
      origin.startsWith('https://127.0.0.1'))
  ) {
    res.header('Access-Control-Allow-Origin', origin);
  } else {
    res.header('Access-Control-Allow-Origin', 'http://localhost');
  }

  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept',
  );
  res.header(
    'Access-Control-Allow-Methods',
    'GET, HEAD, POST, PATCH, DELETE, OPTIONS',
  );

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
};

export default cors;
