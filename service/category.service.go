package service

import (
	"context"

	"google.golang.org/grpc"

	"dragonfieldclient/client"
	category "dragonfieldclient/gen/api/category"
	"dragonfieldclient/model"
)

type CategoryService struct {
	client *client.CategoryClient
	auth   *client.AuthState
}

func NewCategoryService(conn *grpc.ClientConn, auth *client.AuthState) *CategoryService {
	return &CategoryService{client: client.NewCategoryClient(conn), auth: auth}
}

func (s *CategoryService) CreateCategory(name string) (model.Category, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateCategory(ctx, s.auth.Access(), name)
	if err != nil {
		return model.Category{}, toErrDTO(err)
	}
	return categoryToModel(res), nil
}

func (s *CategoryService) GetCategories(skip, take int32) ([]model.Category, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.GetCategories(ctx, s.auth.Access(), &category.GetCategoriesRequest{})
	if err != nil {
		return []model.Category{}, toErrDTO(err)
	}

	out := make([]model.Category, 0, len(res.GetCategories())) // ← 0, не len
	for _, c := range res.GetCategories() {
		out = append(out, categoryToModel(c))
	}
	return out, nil
}

func (s *CategoryService) DeleteCategory(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCategory(ctx, s.auth.Access(), id))
}

func (s *CategoryService) CreateSubCategory(categoryId int32, name string) (model.SubCategory, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateSubCategory(ctx, s.auth.Access(), &category.CreateSubCategoryRequest{
		CategoryId: categoryId, Name: name,
	})
	if err != nil {
		return model.SubCategory{}, toErrDTO(err)
	}
	return subCategoryToModel(res), nil
}

func (s *CategoryService) GetSubCategories(categoryId *int32) ([]model.SubCategory, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetSubCategories(ctx, s.auth.Access(), &category.GetSubCategoriesRequest{
		CategoryId: categoryId,
	})
	if err != nil {
		return make([]model.SubCategory, 0, len(res.GetSubCategories())), toErrDTO(err)
	}
	out := make([]model.SubCategory, 0, len(res.GetSubCategories()))
	for _, c := range res.GetSubCategories() {
		out = append(out, subCategoryToModel(c))
	}
	return out, nil
}

func (s *CategoryService) DeleteSubCategory(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteSubCategory(ctx, s.auth.Access(), id))
}
