import { Request, Response } from 'express'
import { CreatedProductService } from '../../services/product/CreatedProductService'
import { UploadedFile } from 'express-fileupload'
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
})

class CreatedProductController{
    async handle(req: Request, res: Response){

        const {name, price, description, category_id} = req.body

        const createdProductService = new CreatedProductService()

        if(!req.files || Object.keys(req.files).length === 0){
            throw new Error("error upload file image")
        }else{

            //const { originalname, filename: banner} = req.file
            const file: UploadedFile = req.files['file']
            
            const resultFile: UploadApiResponse = await new Promise( (resolve, reject) => {
                cloudinary.uploader.upload_stream({}, function (error, result){
                    if(error){
                        reject(error)
                        return
                    }

                    resolve(result)
                }).end(file.data)
            })

            console.log(resultFile)
            

            const product =  await createdProductService.execute({
                name,
                price,
                description,
                banner: resultFile.url,
                category_id
              })

            return res.json(product)
        }

       

    }
}

export { CreatedProductController }