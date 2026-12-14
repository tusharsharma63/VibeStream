const express = require('express');
const musicController = require("../controllers/music.contoller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require('multer');

const upload = multer({
  storage: multer.memoryStorage()
})


const router = express.Router();

router.post("/upload", authMiddleware.authArtist, upload.single("music"), musicController.createMusic);

router.post("/album", authMiddleware.authArtist, musicController.createAlbum);


router.get("/", authMiddleware.authUser, musicController.getAllMusics);

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums);

router.get("/albums/:albumId", authMiddleware.authUser, musicController.getAlbumById);


router.delete("/delete-music/:musicId", authMiddleware.authArtist, musicController.deleteMusic);

router.delete("/delete-album/:albumId", authMiddleware.authArtist, musicController.deleteAlbum);


module.exports = router;