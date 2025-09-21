"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatailUserController = void 0;
const DetailUserService_1 = require("../../services/user/DetailUserService");
class DatailUserController {
    async handle(req, res) {
        const user_id = req.user_id;
        const datailUserService = new DetailUserService_1.DetailUserService();
        const user = await datailUserService.execute(user_id);
        return res.json(user);
    }
}
exports.DatailUserController = DatailUserController;
//# sourceMappingURL=DatailUserController.js.map