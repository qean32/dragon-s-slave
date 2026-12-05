package wails

import (
	"context"
	"time"

	"google.golang.org/grpc"
	"google.golang.org/protobuf/types/known/structpb"

	card "dragonfieldclient/gen/api/card"
	"dragonfieldclient/service"
)

const rpcTimeout = 10 * time.Second

type CardService struct {
	client *service.CardClient
	auth   *service.AuthState
}

func NewCardService(conn *grpc.ClientConn, auth *service.AuthState) *CardService {
	return &CardService{client: service.NewCardClient(conn), auth: auth}
}

func (s *CardService) CreateCard(
	categoryId, subCategoryId, authorId int32,
	name, subtitle, description, label string,
	gallery []string,
	tagIds, relatedIds []int32,
	attributes map[string]any,
) (CardDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	var attrs *structpb.Struct
	if attributes != nil {
		var err error
		attrs, err = structpb.NewStruct(attributes)
		if err != nil {
			return CardDTO{}, toErrDTO(err)
		}
	}

	res, err := s.client.CreateCard(ctx, s.auth.Access(), &card.CreateCardRequest{
		CategoryId: categoryId, SubCategoryId: subCategoryId, AuthorId: authorId,
		Name: name, Subtitle: subtitle, Description: description, Label: label,
		Gallery: gallery, TagIds: tagIds, RelatedIds: relatedIds,
		Attributes: attrs,
	})
	if err != nil {
		return CardDTO{}, toErrDTO(err)
	}
	return cardToDTO(res), nil
}

func (s *CardService) GetCard(id int32) (CardDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetCard(ctx, s.auth.Access(), id)
	if err != nil {
		return CardDTO{}, toErrDTO(err)
	}
	return cardToDTO(res), nil
}

func (s *CardService) GetCards(skip, take int32, categoryId, subCategoryId, authorId *int32, search *string, tagIds []int32) (CardListResult, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &card.GetCardsRequest{
		Skip: skip, Take: take,
		CategoryId: categoryId, SubCategoryId: subCategoryId, AuthorId: authorId,
		Search: search, TagIds: tagIds,
	}
	res, err := s.client.GetCards(ctx, s.auth.Access(), req)
	if err != nil {
		return CardListResult{}, toErrDTO(err)
	}
	out := CardListResult{Total: res.GetTotal()}
	for _, c := range res.GetCards() {
		out.Cards = append(out.Cards, cardToDTO(c))
	}
	return out, nil
}

func (s *CardService) UpdateCard(req UpdateCardInput) (CardDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	pb := &card.UpdateCardRequest{
		Id:         req.Id,
		CategoryId: req.CategoryId, SubCategoryId: req.SubCategoryId, AuthorId: req.AuthorId,
		Name: req.Name, Subtitle: req.Subtitle, Description: req.Description, Label: req.Label,
		Gallery: req.Gallery, TagIds: req.TagIds, RelatedIds: req.RelatedIds,
	}
	if req.Attributes != nil {
		attrs, err := structpb.NewStruct(req.Attributes)
		if err != nil {
			return CardDTO{}, toErrDTO(err)
		}
		pb.Attributes = attrs
	}

	res, err := s.client.UpdateCard(ctx, s.auth.Access(), pb)
	if err != nil {
		return CardDTO{}, toErrDTO(err)
	}
	return cardToDTO(res), nil
}

func (s *CardService) DeleteCard(id int32) *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteCard(ctx, s.auth.Access(), id))
}
