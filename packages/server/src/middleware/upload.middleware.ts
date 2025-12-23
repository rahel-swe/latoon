import multer from 'multer'
import path from 'path'

const storage = multer.diskStorage({
  destination: 'uploads/lost-found',
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, unique + path.extname(file.originalname))
  }
})

export const uploadLostFoundImages = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
})
