package ransomnote

// CanConstruct reports whether ransomNote can be built from the letters of
// magazine, using each magazine letter at most once.
func CanConstruct(ransomNote string, magazine string) bool {
	seen := make(map[rune]int)

	for _, char := range magazine {
		seen[char]++
	}

	for _, char := range ransomNote {
		if seen[char] == 0 {
			return false
		}
		seen[char]--
	}
	return true
}

// BruteForce searches the magazine again for every letter of the note.
// It compares bytes, so it expects lowercase English letters.
func BruteForce(ransomNote string, magazine string) bool {
	used := make([]bool, len(magazine))
	for i := 0; i < len(ransomNote); i++ {
		found := false
		for j := 0; j < len(magazine); j++ {
			if !used[j] && ransomNote[i] == magazine[j] {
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
