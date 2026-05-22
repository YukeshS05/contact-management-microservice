const express = require('express');
const router = express.Router();
const {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');

// GET    /api/contacts        → Get all contacts
// GET    /api/contacts/:id    → Get one contact
// POST   /api/contacts        → Create contact
// PUT    /api/contacts/:id    → Update contact
// DELETE /api/contacts/:id    → Delete contact

router.get('/',     getAllContacts);
router.get('/:id',  getContactById);
router.post('/',    createContact);
router.put('/:id',  updateContact);
router.delete('/:id', deleteContact);

module.exports = router;