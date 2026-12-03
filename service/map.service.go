package service

import "changeme/model"

type MapService struct{}

func NewMapService() *MapService {
	return &MapService{}
}

func (s *MapService) CreateMap(item model.MapType) (*model.MapType, error) {
	item.ID = 1
	return &item, nil
}

func (s *MapService) GetMap(id int) (*model.MapType, error) {
	return &model.MapType{
		IDType: model.IDType{ID: id},
		MediaType: model.MediaType{
			Rating: 5.0, Description: "Карта подземелья", Votes: 55, Author: "cartographer", Label: "Подземелье",
		},
		Name: "Пещера дракона", Kind: "map", Tags: []string{"подземелье"}, Gallery: []string{"/img/cave.jpg"},
	}, nil
}

func (s *MapService) UpdateMap(item model.MapType) (*model.MapType, error) {
	return &item, nil
}

func (s *MapService) DeleteMap(id int) (bool, error) {
	return true, nil
}
