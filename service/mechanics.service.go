package service

import "changeme/model"

type MechanicsService struct{}

func NewMechanicsService() *MechanicsService {
	return &MechanicsService{}
}

func (s *MechanicsService) CreateMechanics(item model.MechanicsType) (*model.MechanicsType, error) {
	item.ID = 1
	return &item, nil
}

func (s *MechanicsService) GetMechanics(id int) (*model.MechanicsType, error) {
	return &model.MechanicsType{
		IDType: model.IDType{ID: id},
		MediaType: model.MediaType{
			Rating: 4.2, Description: "Система крафта", Votes: 12, Author: "designer", Label: "Крафт",
		},
		Name: "Алхимия", Kind: "mechanics", Tags: []string{"система"}, Gallery: []string{"/img/alchemy.jpg"},
	}, nil
}

func (s *MechanicsService) UpdateMechanics(item model.MechanicsType) (*model.MechanicsType, error) {
	return &item, nil
}

func (s *MechanicsService) DeleteMechanics(id int) (bool, error) {
	return true, nil
}
