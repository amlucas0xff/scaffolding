package cli

import (
	"bytes"
	"strings"
	"testing"
)

func run(t *testing.T, args ...string) (string, error) {
	t.Helper()

	var out bytes.Buffer
	cmd := newRootCmd()
	cmd.SetOut(&out)
	cmd.SetErr(&out)
	cmd.SetArgs(args)

	err := cmd.Execute()
	return out.String(), err
}

func TestGreet(t *testing.T) {
	out, err := run(t, "greet", "world")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !strings.Contains(out, "Hello, world!") {
		t.Errorf("got %q, want it to contain %q", out, "Hello, world!")
	}
}

func TestGreetLoud(t *testing.T) {
	out, err := run(t, "greet", "world", "--loud")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !strings.Contains(out, "HELLO, WORLD!") {
		t.Errorf("got %q, want it to contain %q", out, "HELLO, WORLD!")
	}
}

func TestGreetRequiresName(t *testing.T) {
	if _, err := run(t, "greet"); err == nil {
		t.Error("expected an error when NAME is missing")
	}
}
