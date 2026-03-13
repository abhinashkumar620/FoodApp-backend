import express from 'express'
import { CreateRecipe, DeleteRecipe, EditRecipe, getAllRecipe, getOneRecipe, getRecipeByUserId, savedRecipe, allSaveRecipe } from '../Controllers/recipeControllers.js'
import { Authenticate } from '../middleware/Auth.js';
const router = express.Router();

router.post('/add', Authenticate, CreateRecipe)
router.get('/all', getAllRecipe)

router.get('/save/all', allSaveRecipe)
router.post('/save/:id', Authenticate, savedRecipe)
router.get('/user/:id', getRecipeByUserId)

router.put('/:id', Authenticate, EditRecipe)
router.delete('/:id', Authenticate, DeleteRecipe)
router.get('/:id', getOneRecipe)

export default router
