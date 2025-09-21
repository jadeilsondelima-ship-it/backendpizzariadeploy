"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatedCategoryService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
class CreatedCategoryService {
    async execute({ name }) {
        if (name === '') {
            throw new Error('Name invalid');
        }
        const category = await prisma_1.default.category.create({
            data: {
                name: name,
            },
            select: {
                id: true,
                name: true,
            }
        });
        return category;
    }
}
exports.CreatedCategoryService = CreatedCategoryService;
//# sourceMappingURL=CreatedCategoryService.js.map