package service

import "changeme/model"

type TagService struct{}

func NewTagService() *TagService {
	return &TagService{}
}

func (s *TagService) CreateTag(item model.TagType) (*model.TagType, error) {
	item.ID = 1
	return &item, nil
}

func (s *TagService) GetTag(id int) (*model.TagType, error) {
	return &model.TagType{
		IDType: model.IDType{ID: id},
		Name:   "Фэнтези",
	}, nil
}

func (s *TagService) UpdateTag(item model.TagType) (*model.TagType, error) {
	return &item, nil
}

func (s *TagService) DeleteTag(id int) (bool, error) {
	return true, nil
}
