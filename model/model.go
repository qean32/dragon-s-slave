package model

// ==========================================
// 1. БАЗОВЫЕ ТИПЫ (core)
// ==========================================

type IDType struct {
	ID int `json:"id"`
}

// MediaType содержит общие поля для всех сущностей.
// В Go мы не можем сделать union-тип как в TS, поэтому
// для поля Related используем общий тип.
type MediaType struct {
	Rating      float64       `json:"rating"`
	Description string        `json:"description"`
	Votes       int           `json:"votes"`
	Author      string        `json:"author"`
	Related     []RelatedType `json:"related"`
	Label       string        `json:"label"`
}

// ==========================================
// 2. СУЩНОСТИ (entities)
// ==========================================

type ItemType struct {
	IDType
	MediaType
	Tags    []string `json:"tags"`
	Name    string   `json:"name"`
	Gallery []string `json:"gallery"`
	Kind    string   `json:"kind"` // "item"
}

type MapType struct {
	IDType
	MediaType
	Tags    []string `json:"tags"`
	Name    string   `json:"name"`
	Gallery []string `json:"gallery"`
	Kind    string   `json:"kind"` // "map"
}

type MechanicsType struct {
	IDType
	MediaType
	Tags    []string `json:"tags"`
	Name    string   `json:"name"`
	Gallery []string `json:"gallery"`
	Kind    string   `json:"kind"` // "mechanics"
}

type EntityType struct {
	IDType
	MediaType
	Tags    []string `json:"tags"`
	Name    string   `json:"name"`
	Gallery []string `json:"gallery"`
	Kind    string   `json:"kind"` // "entity"
}

type CharacterType struct {
	IDType
	MediaType
	Kind       string   `json:"kind"` // "character"
	Tags       []string `json:"tags"`
	Name       string   `json:"name"`
	OtherNames []string `json:"otherNames"`
	Gallery    []string `json:"gallery"`
}

// RelatedType — плоская структура для поля Related.
// Так как в Go нет union-типов, мы объединяем все возможные поля.
// Поле Kind подскажет фронтенду, какой именно это тип.
type RelatedType struct {
	IDType
	MediaType
	Kind       string   `json:"kind"`
	Tags       []string `json:"tags"`
	Name       string   `json:"name"`
	Gallery    []string `json:"gallery"`
	OtherNames []string `json:"otherNames,omitempty"` // только для character
}

// ==========================================
// 3. ПРОЧИЕ МОДЕЛИ (tag, user)
// ==========================================

type TagType struct {
	IDType
	Name string `json:"name"`
}

type UserStats struct {
	Works int `json:"works"`
}

type UserType struct {
	IDType
	Email string    `json:"email"`
	Bio   string    `json:"bio"`
	Name  string    `json:"name"`
	Stats UserStats `json:"stats"`
}
