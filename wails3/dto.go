package wails

import "time"

type CardDTO struct {
	Id            int32          `json:"id"`
	CategoryId    int32          `json:"categoryId"`
	SubCategoryId int32          `json:"subCategoryId"`
	AuthorId      int32          `json:"authorId"`
	Name          string         `json:"name"`
	Subtitle      string         `json:"subtitle"`
	Description   string         `json:"description"`
	Label         string         `json:"label"`
	Gallery       []string       `json:"gallery"`
	Attributes    map[string]any `json:"attributes"`
	CreatedAt     time.Time      `json:"createdAt"`
	UpdatedAt     time.Time      `json:"updatedAt"`
}

type TagDTO struct {
	Id   int32  `json:"id"`
	Name string `json:"name"`
}

type CategoryDTO struct {
	Id   int32  `json:"id"`
	Name string `json:"name"`
}

type SubCategoryDTO struct {
	Id         int32  `json:"id"`
	CategoryId int32  `json:"categoryId"`
	Name       string `json:"name"`
}

type UserDTO struct {
	Id    int32  `json:"id"`
	Name  string `json:"name"`
	Email string `json:"email"`
	Bio   string `json:"bio"`
}

type AuthResultDTO struct {
	AccessToken  string  `json:"accessToken"`
	RefreshToken string  `json:"refreshToken"`
	User         UserDTO `json:"user"`
}

type CardListResult struct {
	Cards []CardDTO `json:"cards"`
	Total int32     `json:"total"`
}

type TagListResult struct {
	Tags  []TagDTO `json:"tags"`
	Total int32    `json:"total"`
}

type UpdateCardInput struct {
	Id            int32          `json:"id"`
	CategoryId    *int32         `json:"categoryId"`
	SubCategoryId *int32         `json:"subCategoryId"`
	AuthorId      *int32         `json:"authorId"`
	Name          *string        `json:"name"`
	Subtitle      *string        `json:"subtitle"`
	Description   *string        `json:"description"`
	Label         *string        `json:"label"`
	Gallery       []string       `json:"gallery"`
	TagIds        []int32        `json:"tagIds"`
	RelatedIds    []int32        `json:"relatedIds"`
	Attributes    map[string]any `json:"attributes"`
}
