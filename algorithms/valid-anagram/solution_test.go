package validanagram

import "testing"

func TestSolutions(t *testing.T) {
	tests := []struct {
		s, t string
		want bool
	}{
		{"", "", true},
		{"a", "a", true},
		{"a", "b", false},
		{"anagram", "nagaram", true},
		{"rat", "car", false},
		{"alam", "lama", true},
		{"aab", "abb", false},
		{"alam", "ala", false},
		{"ala", "alam", false},
	}
	for _, tc := range tests {
		for name, fn := range map[string]func(string, string) bool{"count": IsAnagram, "brute": BruteForce} {
			if got := fn(tc.s, tc.t); got != tc.want {
				t.Errorf("%s(%q, %q) = %v, want %v", name, tc.s, tc.t, got, tc.want)
			}
		}
	}
}
