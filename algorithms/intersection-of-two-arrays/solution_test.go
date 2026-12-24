package intersection

import (
	"reflect"
	"sort"
	"testing"
)

func TestSolutions(t *testing.T) {
	tests := []struct {
		nums1, nums2 []int
		want         []int // sorted: the problem allows any order
	}{
		{[]int{1, 2, 2, 1}, []int{2, 2}, []int{2}},
		{[]int{4, 9, 5}, []int{9, 4, 9, 8, 4}, []int{4, 9}},
		{[]int{7, 3, 5, 3}, []int{3, 8, 7, 3}, []int{3, 7}},
		{[]int{1, 2}, []int{3, 4}, nil},
		{[]int{0, -1}, []int{-1, 0}, []int{-1, 0}},
		{nil, []int{1}, nil},
		{[]int{1}, nil, nil},
	}
	for _, tc := range tests {
		for name, fn := range map[string]func([]int, []int) []int{"map": Intersection, "brute": BruteForce} {
			got := fn(tc.nums1, tc.nums2)
			sort.Ints(got)
			if !reflect.DeepEqual(got, tc.want) {
				t.Errorf("%s(%v, %v) = %v, want %v", name, tc.nums1, tc.nums2, got, tc.want)
			}
		}
	}
}
