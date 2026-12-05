package wails

import (
	card "dragonfieldclient/gen/api/card"
	category "dragonfieldclient/gen/api/category"
	tag "dragonfieldclient/gen/api/tag"
	user "dragonfieldclient/gen/api/user"
)

func cardToDTO(c *card.Card) CardDTO {
	if c == nil {
		return CardDTO{}
	}
	out := CardDTO{
		Id:            c.GetId(),
		CategoryId:    c.GetCategoryId(),
		SubCategoryId: c.GetSubCategoryId(),
		AuthorId:      c.GetAuthorId(),
		Name:          c.GetName(),
		Subtitle:      c.GetSubtitle(),
		Description:   c.GetDescription(),
		Label:         c.GetLabel(),
		Gallery:       c.GetGallery(),
	}
	if c.GetAttributes() != nil {
		out.Attributes = c.GetAttributes().AsMap()
	}
	if c.GetCreatedAt() != nil {
		out.CreatedAt = c.GetCreatedAt().AsTime()
	}
	if c.GetUpdatedAt() != nil {
		out.UpdatedAt = c.GetUpdatedAt().AsTime()
	}
	return out
}

func tagToDTO(t *tag.Tag) TagDTO { return TagDTO{Id: t.GetId(), Name: t.GetName()} }

func categoryToDTO(c *category.Category) CategoryDTO {
	return CategoryDTO{Id: c.GetId(), Name: c.GetName()}
}

func subCategoryToDTO(s *category.SubCategory) SubCategoryDTO {
	return SubCategoryDTO{Id: s.GetId(), CategoryId: s.GetCategoryId(), Name: s.GetName()}
}

func userToDTO(u *user.User) UserDTO {
	return UserDTO{Id: u.GetId(), Name: u.GetName(), Email: u.GetEmail(), Bio: u.GetBio()}
}

func publicUserToDTO(u *user.PublicUser) UserDTO {
	return UserDTO{Id: u.GetId(), Name: u.GetName(), Bio: u.GetBio()}
}
