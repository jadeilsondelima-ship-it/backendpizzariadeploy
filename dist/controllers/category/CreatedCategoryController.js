"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatedCategoryController = void 0;
const CreatedCategoryService_1 = require("../../services/category/CreatedCategoryService");
class CreatedCategoryController {
    async handle(req, res) {
        const { name } = req.body;
        const createdCategoryService = new CreatedCategoryService_1.CreatedCategoryService();
        const category = await createdCategoryService.execute({
            name
        });
        return res.json(category);
    }
}
exports.CreatedCategoryController = CreatedCategoryController;
//# sourceMappingURL=CreatedCategoryController.js.map