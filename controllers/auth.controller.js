const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../models'); // le dossier /models contient index.js
const User = db.User;

// 👉 Enregistrement d'un nouvel utilisateur (pas de token ici)
exports.register = async (req, res) => {
    console.log('📥 Route /register appelée');
  console.log('req.body:', req.body);
  
  const { name, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('❌ Erreur lors de la création utilisateur :', err);
    res.status(400).json({
      error: 'Utilisateur déjà existant ou invalide',
      details: err.message
    });
  }
};

// 👉 Connexion : vérifie les identifiants et renvoie un token JWT
exports.login = async (req, res) => {
  console.log('JWT_SECRET:', process.env.JWT_SECRET);
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      console.log('❌ Utilisateur non trouvé');
      return res.status(401).json({ error: 'Utilisateur non trouvé' });
    }

    console.log('🔐 Password entered:', password);
    console.log('🔐 Hashed in DB:', user.password);

    const isValid = await bcrypt.compare(password, user.password);
    console.log('✅ Password valid?', isValid);

    if (!isValid) return res.status(401).json({ error: 'Mot de passe incorrect' });

    const token = jwt.sign({ userId: user.id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('❌ Erreur lors du login :', err);
    res.status(500).json({ error: 'Erreur serveur', details: err.message });
  }
};


// 👉 Vérifie si le token est valide (protégée par middleware)
exports.verify = (req, res) => {
  res.status(200).json({
    message: 'Token valide ✅',
    user: req.user
  });
};
