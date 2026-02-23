const jwt = require('jsonwebtoken');

module.exports.login = function(req, res) {

  const username = req.body.username;
  const password = req.body.password;

  if (username === 'admin' && password === 'password') {

    const token = jwt.sign(
      { username: username },
      'MY_SECRET_KEY',
      { expiresIn: '1h' }
    );

    res.status(200).json({ token });

  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }

};