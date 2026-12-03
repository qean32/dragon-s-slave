package service

import "changeme/model"

type EntityService struct{}

func NewEntityService() *EntityService {
	return &EntityService{}
}

func (s *EntityService) CreateEntity(item model.EntityType) (*model.EntityType, error) {
	item.ID = 1
	return &item, nil
}

func (s *EntityService) GetEntity(id int) (*model.EntityType, error) {
	return &model.EntityType{
		IDType: model.IDType{ID: id},
		MediaType: model.MediaType{
			Rating: 3.8, Description: "Древнее существо", Votes: 7, Author: "bestiary", Label: "Голем",
		},
		Name: "Каменный голем", Kind: "entity", Tags: []string{"голем"}, Gallery: []string{"/img/golem.jpg"},
	}, nil
}

func (s *EntityService) UpdateEntity(item model.EntityType) (*model.EntityType, error) {
	return &item, nil
}

func (s *EntityService) DeleteEntity(id int) (bool, error) {
	return true, nil
}
