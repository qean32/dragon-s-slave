package wails

import (
	"context"
	"google.golang.org/grpc"

	user "dragonfieldclient/gen/api/user"
	"dragonfieldclient/service"
)

type UserService struct {
	client *service.UserClient
	auth   *service.AuthState
}

func NewUserService(conn *grpc.ClientConn, auth *service.AuthState) *UserService {
	return &UserService{client: service.NewUserClient(conn), auth: auth}
}

func (s *UserService) Registration(name, email, password string) (AuthResultDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.Registration(ctx, name, email, password)
	if err != nil {
		return AuthResultDTO{}, toErrDTO(err)
	}
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
	return AuthResultDTO{
		AccessToken: res.GetAccessToken(), RefreshToken: res.GetRefreshToken(),
		User: userToDTO(res.GetUser()),
	}, nil
}

func (s *UserService) Auth(email, password string) (AuthResultDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.Auth(ctx, email, password)
	if err != nil {
		return AuthResultDTO{}, toErrDTO(err)
	}
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
	return AuthResultDTO{
		AccessToken: res.GetAccessToken(), RefreshToken: res.GetRefreshToken(),
		User: userToDTO(res.GetUser()),
	}, nil
}

func (s *UserService) Refresh() (AuthResultDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.Refresh(ctx, s.auth.Refresh())
	if err != nil {
		s.auth.Clear()
		return AuthResultDTO{}, toErrDTO(err)
	}
	s.auth.Set(res.GetAccessToken(), res.GetRefreshToken())
	return AuthResultDTO{
		AccessToken: res.GetAccessToken(), RefreshToken: res.GetRefreshToken(),
		User: userToDTO(res.GetUser()),
	}, nil
}

func (s *UserService) Logout() *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	err := s.client.Logout(ctx, s.auth.Refresh())
	s.auth.Clear()
	return toErrDTO(err)
}

func (s *UserService) ResetPassword(email string) *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ResetPassword(ctx, email))
}

func (s *UserService) ChangePassword(newPassword string) *errDTO {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.ChangePassword(ctx, s.auth.Access(), newPassword))
}

func (s *UserService) UpdateUser(name, email, bio *string) (UserDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.UpdateUser(ctx, s.auth.Access(), &user.UpdateUserRequest{
		Name: name, Email: email, Bio: bio,
	})
	if err != nil {
		return UserDTO{}, toErrDTO(err)
	}
	return userToDTO(res), nil
}

func (s *UserService) GetUser(id int32) (UserDTO, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetUser(ctx, s.auth.Access(), id)
	if err != nil {
		return UserDTO{}, toErrDTO(err)
	}
	return publicUserToDTO(res), nil
}

func (s *UserService) GetUsers(skip, take int32) ([]UserDTO, int32, *errDTO) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetUsers(ctx, s.auth.Access(), &user.GetUsersRequest{Skip: skip, Take: take})
	if err != nil {
		return nil, 0, toErrDTO(err)
	}
	out := make([]UserDTO, 0, len(res.GetUsers()))
	for _, u := range res.GetUsers() {
		out = append(out, publicUserToDTO(u))
	}
	return out, res.GetTotal(), nil
}
