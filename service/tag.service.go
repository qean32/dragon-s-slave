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

func (s *TagService) GetTags(id int) (*[]model.TagType, error) {
	tags := []model.TagType{
		{
			IDType: model.IDType{ID: id},
			Name:   "Фэнтези",
		},
	}
	return &tags, nil
}

func (s *TagService) DeleteTag(id int) (bool, error) {
	return true, nil
}
