package validanagram

// IsAnagram reports whether t uses exactly the letters of s.
// Both strings are expected to hold single-byte (lowercase English) letters.
func IsAnagram(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}
	count := make(map[byte]int)
	for i := 0; i < len(s); i++ {
		count[s[i]]++
	}
	for i := 0; i < len(t); i++ {
		if count[t[i]] == 0 {
			return false
		}
		count[t[i]]--
	}
	return true
}

// BruteForce crosses out one matching letter of t for every letter of s.
func BruteForce(s string, t string) bool {
	if len(s) != len(t) {
		return false
	}
	used := make([]bool, len(t))
	for i := 0; i < len(s); i++ {
		found := false
		for j := 0; j < len(t); j++ {
			if !used[j] && s[i] == t[j] {
				used[j] = true
				found = true
				break
			}
		}
		if !found {
			return false
		}
	}
	return true
}
