// Task 1: create user profile
let userProfile = [
  "Alice Johnson",
  28,
  true,
  "New York, USA",
  {
    indoor: "Reading",
    outdoor: "Cycling"
  }
];

// Task 2: Access & log profile details
console.log("User Name: ", userProfile[0]);
console.log("Outdoor Hobby: ", userProfile[4].outdoor);

// Task 3: Modify profile
userProfile[1] = 29;
userProfile[4].creative = "Photography";

// Task 4: Display updated profile
console.log("Updated Profile: ", userProfile);
