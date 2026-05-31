const express = require("express");
const contacts = require("../controllers/contact.controller");

const router = express.Router();

// GET /api/contacts/favorite - Get all favorite contacts
router.get("/favorite", contacts.findAllFavorite);

// POST /api/contacts - Create a new contact
router.post("/", contacts.create);

// GET /api/contacts - Get all contacts (supports ?name= query)
router.get("/", contacts.findAll);

// DELETE /api/contacts - Delete all contacts
router.delete("/", contacts.deleteAll);

// GET /api/contacts/:id - Get a single contact by id
router.get("/:id", contacts.findOne);

// PUT /api/contacts/:id - Update a contact by id
router.put("/:id", contacts.update);

// DELETE /api/contacts/:id - Delete a contact by id
router.delete("/:id", contacts.delete);

module.exports = router;
