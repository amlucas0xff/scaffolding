// Command app is a command-line application.
package main

import (
	"context"
	"os"
	"os/signal"

	"github.com/amlucas0xff/app/internal/cli"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt)
	defer stop()

	if err := cli.Execute(ctx); err != nil {
		os.Exit(1)
	}
}
