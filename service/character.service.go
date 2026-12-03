package service

import "changeme/model"

type CharacterService struct{}

func NewCharacterService() *CharacterService {
	return &CharacterService{}
}

func (s *CharacterService) CreateCharacter(item model.CharacterType) (*model.CharacterType, error) {
	item.ID = 1
	return &item, nil
}

func (s *CharacterService) GetCharacter(id int) (*model.CharacterType, error) {
	return &model.CharacterType{
		IDType: model.IDType{ID: id},
		MediaType: model.MediaType{
			Rating: 4.9, Description: "Эльфийский следопыт", Votes: 120, Author: "author1", Label: "Эльф",
		},
		Name: "Леголас", OtherNames: []string{"Принц", "Стрелок"}, Kind: "character",
		Tags: []string{"эльф", "лучник"}, Gallery: []string{"/img/elf.jpg"},
	}, nil
}

func (s *CharacterService) UpdateCharacter(item model.CharacterType) (*model.CharacterType, error) {
	return &item, nil
}

func (s *CharacterService) DeleteCharacter(id int) (bool, error) {
	return true, nil
}
