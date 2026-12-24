package intersection

// Intersection returns the values present in both slices, each exactly once,
// in the order they first appear in nums2. It returns nil when there are none.
func Intersection(nums1 []int, nums2 []int) []int {
	var result []int
	seen := make(map[int]bool)

	for _, num := range nums1 {
		seen[num] = true
	}

	for _, num := range nums2 {
		if seen[num] {
			seen[num] = false
			result = append(result, num)
		}
	}
	return result
}

// BruteForce scans nums2 again for every value of nums1.
func BruteForce(nums1 []int, nums2 []int) []int {
	var result []int
	for _, a := range nums1 {
		for _, b := range nums2 {
			if a == b {
				if !contains(result, a) {
					result = append(result, a)
				}
				break
			}
		}
	}
	return result
}

func contains(values []int, want int) bool {
	for _, v := range values {
		if v == want {
			return true
		}
	}
	return false
}
