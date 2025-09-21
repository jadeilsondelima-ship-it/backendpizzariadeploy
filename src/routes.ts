import { Router } from 'express';
import multer from 'multer';
import { CreateUserController } from './controllers/user/CreateUserController'
import { AuthUserController } from './controllers/user/AuthUserController'
import { DatailUserController } from './controllers/user/DatailUserController'

import { isAuthenticated } from './middlewares/isAuthenticated'
import { CreatedCategoryController } from './controllers/category/CreatedCategoryController';
import { ListCategoryController } from './controllers/category/ListCategoryController';
import { CreatedProductController } from './controllers/product/CreatedProductController';
import uploadConfig from './config/multer'
import { listByCategoryController } from './controllers/product/listByCategoryController';
import { CreateOrderController } from './controllers/order/CreateOrderController';
import { RemoveOrderController } from './controllers/order/RemoveOrderController';
import { AddItemController } from './controllers/order/AddItemController';
import { RemoveItemController } from './controllers/order/RemoveItemController';
import { SendOrderController } from './controllers/order/SendOrderController';
import { ListOrdersController } from './controllers/order/ListOrdersController';
import { DetailOrderController } from './controllers/order/DetailOrderController';
import { FinishOrderController } from './controllers/order/FinishOrderController';
const router = Router();

const upload = multer(uploadConfig.upload("./tmp"))

//Rotas User
router.post('/users', new CreateUserController().handle)

router.post('/session', new AuthUserController().handle)

router.get('/me', isAuthenticated, new DatailUserController().handle)

// Rotas Category
router.post('/category', isAuthenticated, new CreatedCategoryController().handle)

router.get('/category', isAuthenticated, new ListCategoryController().handle)

//Rotas Products
//router.post('/product', isAuthenticated, upload.single('file'), new CreatedProductController().handle)
router.post('/product', isAuthenticated, new CreatedProductController().handle)
router.get('/category/product', isAuthenticated, new listByCategoryController().handle)

//Rotas Order
router.post('/order', isAuthenticated, new CreateOrderController().handle)
router.delete('/order', isAuthenticated, new RemoveOrderController().handle)
router.post('/order/add', isAuthenticated, new AddItemController().handle)
router.delete('/order/remove', isAuthenticated, new RemoveItemController().handle)
router.put('/order/send', isAuthenticated, new SendOrderController().handle)
router.get('/orders', isAuthenticated, new ListOrdersController().handle)
router.get('/order/detail', isAuthenticated, new DetailOrderController().handle)
router.put('/order/finish', isAuthenticated, new FinishOrderController().handle)


export { router };