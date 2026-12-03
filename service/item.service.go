package service

import "changeme/model"

type ItemService struct{}

func NewItemService() *ItemService {
	return &ItemService{}
}

func (s *ItemService) CreateItem(item model.ItemType) (*model.ItemType, error) {
	item.ID = 1 // Заглушка: имитация сохранения
	return &item, nil
}

func (s *ItemService) GetItem(id int) (*model.ItemType, error) {
	return &model.ItemType{
		IDType: model.IDType{ID: id},
		MediaType: model.MediaType{
			Rating: 4.5, Description: "Описание предмета", Votes: 10, Author: "admin", Label: "Меч",
		},
		Name: "Меч дракона", Kind: "item", Tags: []string{"оружие"}, Gallery: []string{"/img/sword.jpg"},
	}, nil
}

func (s *ItemService) UpdateItem(item model.ItemType) (*model.ItemType, error) {
	return &item, nil
}

func (s *ItemService) DeleteItem(id int) (bool, error) {
	return true, nil
}
