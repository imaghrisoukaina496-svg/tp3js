import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { query } from '../config/db.js';

const router = Router();

const getUsers = async () => {
  const { rows } = await query(
    'SELECT id, nom, prenom, email FROM utilisateurs ORDER BY id DESC LIMIT 10'
  );
  return rows;
};

const validateUser = [
  body('nom')
    .isLength({ min: 2 })
    .withMessage('Le nom doit contenir au moins 2 caractères')
    .trim(),

  body('prenom')
    .isLength({ min: 2 })
    .withMessage('Le prénom doit contenir au moins 2 caractères')
    .trim(),

  body('email')
    .isEmail()
    .withMessage('Adresse email invalide')
    .normalizeEmail(),

  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      try {
        const users = await getUsers();

        return res.status(400).render('pages/home', {
          title: 'Erreur',
          users,
          error: errors.array().map(e => e.msg).join(', ')
        });
      } catch (err) {
        return res.status(500).render('pages/home', {
          title: 'Erreur',
          users: [],
          error: 'Erreur de validation'
        });
      }
    }

    next();
  }
];

router.get('/', async (req, res) => {
  try {
    const users = await getUsers();

    res.render('pages/home', {
      title: 'Gestion des utilisateurs',
      users,
      error: null
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('pages/home', {
      title: 'Erreur',
      users: [],
      error: 'Erreur serveur'
    });
  }
});

router.post('/users', validateUser, async (req, res) => {
  const { nom, prenom, email } = req.body;

  try {
    await query(
      'INSERT INTO utilisateurs (nom, prenom, email) VALUES ($1, $2, $3)',
      [nom, prenom, email]
    );

    res.redirect('/');
  } catch (err) {
    console.error(err);

    const users = await getUsers();

    res.status(500).render('pages/home', {
      title: 'Erreur',
      users,
      error: 'Échec de création'
    });
  }
});

router.post('/users/:id/edit', async (req, res) => {
  console.log('ROUTE EDIT APPELEE');
  console.log('ID =', req.params.id);
  console.log('BODY =', req.body);

  const { id } = req.params;
  const { nom, prenom, email } = req.body;

  try {
    const result = await query(
      'UPDATE utilisateurs SET nom = $1, prenom = $2, email = $3 WHERE id = $4',
      [nom, prenom, email, id]
    );

    console.log('UPDATE RESULT =', result.rowCount);

    res.send('Modification OK');
  } catch (err) {
    console.error('ERREUR SQL =', err);
    res.status(500).send(`Erreur SQL: ${err.message}`);
  }
});

router.post('/users/:id/delete', async (req, res) => {
  const { id } = req.params;

  try {
    await query('DELETE FROM utilisateurs WHERE id = $1', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);

    const users = await getUsers();

    res.status(500).render('pages/home', {
      title: 'Erreur',
      users,
      error: 'Erreur de suppression'
    });
  }
});

export default router;