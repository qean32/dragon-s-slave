package service

import "changeme/model"

type UserService struct{}

func NewUserService() *UserService {
	return &UserService{}
}

func (s *UserService) CreateUser(item model.UserType) (*model.UserType, error) {
	item.ID = 1
	return &item, nil
}

func (s *UserService) GetUser(id int) (*model.UserType, error) {
	return &model.UserType{
		IDType: model.IDType{ID: id},
		Email:  "user@example.com",
		Bio:    "Разработчик миров",
		Name:   "Ivan",
		Stats:  model.UserStats{Works: 42},
	}, nil
}

func (s *UserService) UpdateUser(item model.UserType) (*model.UserType, error) {
	return &item, nil
}

func (s *UserService) DeleteUser(id int) (bool, error) {
	return true, nil
}
