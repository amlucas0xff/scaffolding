// Package cli wires the command tree.
package cli

import (
	"context"
	"fmt"
	"strings"

	"github.com/spf13/cobra"
)

// version is overwritten at build time via -ldflags.
var version = "dev"

func newRootCmd() *cobra.Command {
	root := &cobra.Command{
		Use:           "app",
		Short:         "A command-line application",
		Version:       version,
		SilenceUsage:  true,
		SilenceErrors: false,
	}
	root.AddCommand(newGreetCmd())
	return root
}

func newGreetCmd() *cobra.Command {
	var loud bool

	cmd := &cobra.Command{
		Use:   "greet NAME",
		Short: "Greet NAME",
		Args:  cobra.ExactArgs(1),
		RunE: func(cmd *cobra.Command, args []string) error {
			message := fmt.Sprintf("Hello, %s!", args[0])
			if loud {
				message = strings.ToUpper(message)
			}
			if _, err := fmt.Fprintln(cmd.OutOrStdout(), message); err != nil {
				return fmt.Errorf("writing greeting: %w", err)
			}
			return nil
		},
	}
	cmd.Flags().BoolVar(&loud, "loud", false, "shout the greeting")
	return cmd
}

// Execute runs the root command.
func Execute(ctx context.Context) error {
	if err := newRootCmd().ExecuteContext(ctx); err != nil {
		return fmt.Errorf("running app: %w", err)
	}
	return nil
}
