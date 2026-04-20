const router = require("express").Router();
const c = require("../controllers/urlController");

router.post("/shorten", c.create);
router.get("/urls", c.getAll);
router.delete("/urls/:id", c.delete);
router.get("/health", c.health);
router.get("/:code", c.redirect);

module.exports = router;