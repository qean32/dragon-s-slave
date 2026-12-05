package wails

import (
	"context"

	"google.golang.org/grpc"

	tag "dragonfieldclient/gen/api/tag"
	"dragonfieldclient/model"
	"dragonfieldclient/service"
)

type TagService struct {
	client *service.TagClient
	auth   *service.AuthState
}

func NewTagService(conn *grpc.ClientConn, auth *service.AuthState) *TagService {
	return &TagService{client: service.NewTagClient(conn), auth: auth}
}

func (s *TagService) CreateTag(name string) (model.Tag, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateTag(ctx, s.auth.Access(), name)
	if err != nil {
		return model.Tag{}, toErrDTO(err)
	}
	return tagToModel(res), nil
}

type TagListResult struct {
	Tags  []model.Tag `json:"tags"`
	Total int32       `json:"total"`
}

func (s *TagService) GetTags(skip, take int32, search *string) (TagListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetTags(ctx, s.auth.Access(), &tag.GetTagsRequest{
		Skip: skip, Take: take, Search: search,
	})
	if err != nil {
		return TagListResult{}, toErrDTO(err)
	}
	out := TagListResult{Total: res.GetTotal()}
	for _, t := range res.GetTags() {
		out.Tags = append(out.Tags, tagToModel(t))
	}
	return out, nil
}

func (s *TagService) DeleteTag(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteTag(ctx, s.auth.Access(), id))
}
