const express = require('express');
const router = express.Router();
const { getContacts ,
    createContact,
    getContact,
    deleteContact,
    updateContact
}=require('../controllers/contactController');
const validateTokenHandler = require('../middleware/validateTokenHandler');

router.use(validateTokenHandler); // Apply to all routes below
router.route("/").get(getContacts).post(createContact);

router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);

module.exports= router;