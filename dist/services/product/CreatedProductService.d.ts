interface ProductRequest {
    name: string;
    price: string;
    description: string;
    banner: string;
    category_id: string;
}
declare class CreatedProductService {
    execute({ name, price, description, banner, category_id }: ProductRequest): Promise<{
        name: string;
        id: string;
        created_at: Date | null;
        update_at: Date | null;
        price: string;
        description: string;
        banner: string;
        category_id: string;
    }>;
}
export { CreatedProductService };
//# sourceMappingURL=CreatedProductService.d.ts.map