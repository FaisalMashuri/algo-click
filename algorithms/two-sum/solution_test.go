package twosum

import (
	"reflect"
	"testing"
)

func TestSolutions(t *testing.T) {
	tests := []struct {
		nums   []int
		target int
		want   []int
	}{
		{[]int{2, 7, 11, 15}, 9, []int{0, 1}},
		{[]int{3, 3}, 6, []int{0, 1}},
		{[]int{-3, 4, 0}, -3, []int{0, 2}},
		{[]int{3, 2, 4}, 6, []int{1, 2}},
		{[]int{1, 2}, 8, nil},
	}
	for _, tc := range tests {
		for name, fn := range map[string]func([]int, int) []int{"map": TwoSum, "brute": BruteForce} {
			if got := fn(tc.nums, tc.target); !reflect.DeepEqual(got, tc.want) {
				t.Errorf("%s(%v,%d) = %v, want %v", name, tc.nums, tc.target, got, tc.want)
			}
		}
	}
}
