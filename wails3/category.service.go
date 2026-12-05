package wails

import (
	"context"

	"google.golang.org/grpc"

	category "dragonfieldclient/gen/api/category"
	"dragonfieldclient/service"
)

type CategoryService struct {
	client *service.CategoryClient
	auth   *service.AuthState
}

func NewCategoryService(conn *grpc.ClientConn, auth *service.AuthState) *CategoryService {
	return &CategoryService{client: service.NewCategoryClient(conn), auth: auth}
}

func (s *CategoryService) CreateCategory(name string) (CategoryDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateCategory(ctx, s.auth.Access(), name)
	if err != nil {
		return CategoryDTO{}, toErrDTO(err)
	}
	return categoryToDTO(res), nil
}

func (s *CategoryService) GetCategories(skip, take int32) ([]CategoryDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetCategories(ctx, s.auth.Access(), &category.GetCategoriesRequest{Skip: skip, Take: take})
	if err != nil {
		return nil, toErrDTO(err)
	}
	out := make([]CategoryDTO, 0, len(res.GetCategories()))
	for _, c := range res.GetCategories() {
		out = append(out, categoryToDTO(c))
	}
	return out, nil
}

func (s *CategoryService) DeleteCategory(id int32) *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCategory(ctx, s.auth.Access(), id))
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (SubCategoryDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateSubCategory(ctx, s.auth.Access(), &category.CreateSubCategoryRequest{
		CategoryId: categoryId, Name: name,
	})
	if err != nil {
		return SubCategoryDTO{}, toErrDTO(err)
	}
	return subCategoryToDTO(res), nil
}

func (s *CategoryService) GetSubCategories(categoryId *int32) ([]SubCategoryDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetSubCategories(ctx, s.auth.Access(), &category.GetSubCategoriesRequest{
		CategoryId: categoryId,
	})
	if err != nil {
		return nil, toErrDTO(err)
	}
	out := make([]SubCategoryDTO, 0, len(res.GetSubCategories()))
	for _, c := range res.GetSubCategories() {
		out = append(out, subCategoryToDTO(c))
	}
	return out, nil
}

func (s *CategoryService) DeleteSubCategory(id int32) *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSubCategory(ctx, s.auth.Access(), id))
}
