package service

import (
	"context"
	"sync"

	"google.golang.org/grpc"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/credentials/insecure"
	"google.golang.org/grpc/metadata"
	"google.golang.org/grpc/status"
)

// Dial открывает соединение. Для прода — credentials.NewTLS(...).
func Dial(addr string) (*grpc.ClientConn, error) {
	return grpc.NewClient(addr, grpc.WithTransportCredentials(insecure.NewCredentials()))
}

// WithAuth прокидывает access-токен в metadata. Экспортирован,
// потому что его могут использовать и другие пакеты (тесты, CLI).
func WithAuth(ctx context.Context, token string) context.Context {
	if token == "" {
		return ctx
	}
	return metadata.AppendToOutgoingContext(ctx, "authorization", "Bearer "+token)
}

// ErrCode — удобный доступ к gRPC-коду из любого места.
func ErrCode(err error) codes.Code {
	if err == nil {
		return codes.OK
	}
	if st, ok := status.FromError(err); ok {
		return st.Code()
	}
	return codes.Unknown
}

// AuthState хранит access/refresh токены. Вынесен в транспорт,
// потому что токены передаются именно в gRPC-вызовах.
type AuthState struct {
	mu           sync.RWMutex
	accessToken  string
	refreshToken string
}

func NewAuthState() *AuthState { return &AuthState{} }

func (a *AuthState) Set(access, refresh string) {
	a.mu.Lock()
	a.accessToken, a.refreshToken = access, refresh
	a.mu.Unlock()
}
func (a *AuthState) Access() string  { a.mu.RLock(); defer a.mu.RUnlock(); return a.accessToken }
func (a *AuthState) Refresh() string { a.mu.RLock(); defer a.mu.RUnlock(); return a.refreshToken }
func (a *AuthState) Clear()          { a.Set("", "") }
