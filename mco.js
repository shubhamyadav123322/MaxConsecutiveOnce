// Max Consecutive Onces.
// [1,1,0,1,1,1]
// [1,0,1,1,0,1]
// [0,0,0,0]
// [1,1,1,1,1,1]
// [1,0,1,1,0]

// Question 1.
function one(nums1) {
  let currCount1 = 0;
  let maxCount1 = 0;
  for (let i = 0; i < nums1.length; i++) {
    if (nums1[i] == 1) {
      currCount1++;
    } else {
      maxCount1 = Math.max(currCount1, maxCount1);
      currCount1 = 0;
    }
  }
  return Math.max(maxCount1, currCount1);
}
console.log(one([1, 1, 0, 1, 1, 1]));

// Question 2.
function two(nums2) {
  let currCount2 = 0;
  let maxCount2 = 0;
  for (let i = 0; i < nums2.length; i++) {
    if (nums2[i] == 1) {
      currCount2++;
    } else {
      maxCount2 = Math.max(currCount2, maxCount2);
      currCount2 = 0;
    }
  }
  return Math.max(maxCount2, currCount2);
}
console.log(two([1, 0, 1, 1, 0, 1]));

// Question 3.
function three(nums3) {
  let currCount3 = 0;
  let maxCount3 = 0;
  for (let i = 0; i < nums3.length; i++) {
    if (nums3[i] == 1) {
      currCount3++;
    } else {
      maxCount3 = Math.max(currCount3, maxCount3);
      currCount3 = 0;
    }
  }
  return Math.max(maxCount3, currCount3);
}
console.log(three([0, 0, 0, 0]));

// Question 4.
function four(nums4) {
  let currCount4 = 0;
  let maxCount4 = 0;
  for (let i = 0; i < nums4.length; i++) {
    if (nums4[i] == 1) {
      currCount4++;
    } else {
      maxCount4 = Math.max(currCount4, maxCount4);
      currCount4 = 0;
    }
  }
  return Math.max(maxCount4, currCount4);
}
console.log(four([1, 1, 1, 1, 1, 1]));

// Question 5.
function five(nums5) {
  let currCount5 = 0;
  let maxCount5 = 0;
  for (let i = 0; i < nums5.length; i++) {
    if (nums5[i] == 1) {
      currCount5++;
    } else {
      maxCount5 = Math.max(currCount5, maxCount5);
      currCount5 = 0;
    }
  }
  return Math.max(maxCount5, currCount5);
}
console.log(five([1, 0, 1, 1, 0]));
