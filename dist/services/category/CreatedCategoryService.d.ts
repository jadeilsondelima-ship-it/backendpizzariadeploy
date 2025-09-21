interface CategoryRequest {
    name: string;
}
declare class CreatedCategoryService {
    execute({ name }: CategoryRequest): Promise<{
        name: string;
        id: string;
    }>;
}
export { CreatedCategoryService };
//# sourceMappingURL=CreatedCategoryService.d.ts.map