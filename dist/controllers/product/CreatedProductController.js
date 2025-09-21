"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatedProductController = void 0;
const CreatedProductService_1 = require("../../services/product/CreatedProductService");
const cloudinary_1 = require("cloudinary");
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
});
class CreatedProductController {
    async handle(req, res) {
        const { name, price, description, category_id } = req.body;
        const createdProductService = new CreatedProductService_1.CreatedProductService();
        if (!req.files || Object.keys(req.files).length === 0) {
            throw new Error("error upload file image");
        }
        else {
            //const { originalname, filename: banner} = req.file
            const file = req.files['file'];
            const resultFile = await new Promise((resolve, reject) => {
                cloudinary_1.v2.uploader.upload_stream({}, function (error, result) {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(result);
                }).end(file.data);
            });
            console.log(resultFile);
            const product = await createdProductService.execute({
                name,
                price,
                description,
                banner: resultFile.url,
                category_id
            });
            return res.json(product);
        }
    }
}
exports.CreatedProductController = CreatedProductController;
//# sourceMappingURL=CreatedProductController.js.map