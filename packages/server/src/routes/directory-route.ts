import { Router } from 'express'
import {
  getDirectories,
  getDirectoryById,
  createDirectory,
  updateDirectory,
  deleteDirectory
} from '../controllers/directory-controller'

const directoryRouter = Router()

directoryRouter.get('/', getDirectories)
directoryRouter.get('/:id', getDirectoryById)
directoryRouter.post('/', createDirectory)
directoryRouter.put('/:id', updateDirectory)
directoryRouter.delete('/:id', deleteDirectory)

export default directoryRouter
