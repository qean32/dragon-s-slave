package main

import (
	"embed"
	"log"
	"time"

	"github.com/wailsapp/wails/v3/pkg/application"

	"dragonfieldclient/service"
	"dragonfieldclient/wails3"
)

//go:embed all:frontend/dist
var assets embed.FS

func init() {
	application.RegisterEvent[string]("time")
}

func main() {
	conn, err := service.Dial("localhost:8080")
	if err != nil {
		log.Fatalf("grpc dial: %v", err)
	}
	defer conn.Close()

	auth := service.NewAuthState()

	app := application.New(application.Options{
		Name:        "dragonfield",
		Description: "dragonfield client",
		Services: []application.Service{
			application.NewService(wails.NewCardService(conn, auth)),
			application.NewService(wails.NewCategoryService(conn, auth)),
			application.NewService(wails.NewTagService(conn, auth)),
			application.NewService(wails.NewUserService(conn, auth)),
		},
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Mac: application.MacOptions{
			ApplicationShouldTerminateAfterLastWindowClosed: true,
		},
	})

	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:     "",
		Width:     1000,
		Height:    618,
		MinHeight: 618,
		MinWidth:  1000,
		Mac: application.MacWindow{
			InvisibleTitleBarHeight: 50,
			Backdrop:                application.MacBackdropTranslucent,
			TitleBar:                application.MacTitleBarHiddenInset,
		},
		BackgroundColour: application.NewRGB(6, 7, 15),
		URL:              "/",
	})

	go func() {
		for {
			app.Event.Emit("time", time.Now().Format(time.RFC1123))
			time.Sleep(time.Second)
		}
	}()

	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
