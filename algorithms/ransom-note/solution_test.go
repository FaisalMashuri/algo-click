package ransomnote

import "testing"

func TestSolutions(t *testing.T) {
	tests := []struct {
		note, magazine string
		want           bool
	}{
		{"a", "b", false},
		{"aa", "ab", false},
		{"aa", "aab", true},
		{"", "", true},
		{"", "abc", true},
		{"a", "", false},
		{"kaku", "kakatua", true},
		{"aku", "kuaci", true},
		{"kuku", "kakatua", false},
	}
	for _, tc := range tests {
		for name, fn := range map[string]func(string, string) bool{"count": CanConstruct, "brute": BruteForce} {
			if got := fn(tc.note, tc.magazine); got != tc.want {
				t.Errorf("%s(%q, %q) = %v, want %v", name, tc.note, tc.magazine, got, tc.want)
			}
		}
	}
}
