package service

import (
	"context"
	"dragonfieldclient/gen/api/user"

	"google.golang.org/grpc"
)

type UserClient struct {
	cc user.UserServiceClient
}

func NewUserClient(conn *grpc.ClientConn) *UserClient {
	return &UserClient{cc: user.NewUserServiceClient(conn)}
}

// Registration — без токена
func (c *UserClient) Registration(ctx context.Context, name, email, password string) (*user.AuthResponse, error) {
	return c.cc.Registration(ctx, &user.RegistrationRequest{
		Name: name, Email: email, Password: password,
	})
}

func (c *UserClient) Auth(ctx context.Context, email, password string) (*user.AuthResponse, error) {
	return c.cc.Auth(ctx, &user.AuthRequest{Email: email, Password: password})
}

func (c *UserClient) Refresh(ctx context.Context, refreshToken string) (*user.AuthResponse, error) {
	return c.cc.Refresh(ctx, &user.RefreshRequest{RefreshToken: refreshToken})
}

func (c *UserClient) ResetPassword(ctx context.Context, email string) error {
	_, err := c.cc.ResetPassword(ctx, &user.ResetPasswordRequest{Email: email})
	return err
}

func (c *UserClient) ChangePassword(ctx context.Context, token, newPassword string) error {
	_, err := c.cc.ChangePassword(WithAuth(ctx, token), &user.ChangePasswordRequest{
		NewPassword: newPassword,
	})
	return err
}

func (c *UserClient) UpdateUser(ctx context.Context, token string, req *user.UpdateUserRequest) (*user.User, error) {
	return c.cc.UpdateUser(WithAuth(ctx, token), req)
}

func (c *UserClient) GetUser(ctx context.Context, token string, id int32) (*user.PublicUser, error) {
	return c.cc.GetUser(WithAuth(ctx, token), &user.GetUserRequest{Id: id})
}

func (c *UserClient) GetUsers(ctx context.Context, token string, req *user.GetUsersRequest) (*user.GetUsersResponse, error) {
	return c.cc.GetUsers(WithAuth(ctx, token), req)
}

func (c *UserClient) Logout(ctx context.Context, refreshToken string) error {
	_, err := c.cc.Logout(ctx, &user.LogoutRequest{RefreshToken: refreshToken})
	return err
}
