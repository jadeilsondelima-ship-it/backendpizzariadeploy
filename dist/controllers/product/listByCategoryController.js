"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listByCategoryController = void 0;
const listByCategoryService_1 = require("../../services/product/listByCategoryService");
class listByCategoryController {
    async handle(req, res) {
        const category_id = req.query.category_id;
        const listByCategory = new listByCategoryService_1.ListByCategoryService();
        const products = await listByCategory.execute({
            category_id
        });
        return res.json(products);
    }
}
exports.listByCategoryController = listByCategoryController;
//# sourceMappingURL=listByCategoryController.js.map