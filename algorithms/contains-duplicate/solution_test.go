package containsduplicate

import "testing"

func TestSolutions(t *testing.T) {
	tests := []struct {
		nums []int
		want bool
	}{
		{nil, false},
		{[]int{7}, false},
		{[]int{1, 2, 3, 1}, true},
		{[]int{1, 2, 3, 4}, false},
		{[]int{-1, 1}, false},
		{[]int{0, 0}, true},
		{[]int{41, 18, 27, 35, 18}, true},
	}
	for _, tc := range tests {
		for name, fn := range map[string]func([]int) bool{"set": ContainsDuplicate, "brute": BruteForce} {
			if got := fn(tc.nums); got != tc.want {
				t.Errorf("%s(%v) = %v, want %v", name, tc.nums, got, tc.want)
			}
		}
	}
}
