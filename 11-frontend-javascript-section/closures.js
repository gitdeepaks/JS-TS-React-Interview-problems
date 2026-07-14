//global scope
function local() {
  //local scope
  var uername = "RoadwalaToProFullstackAIcoder";
  //   Inner scope 2
  function displayName() {
    console.log(uername);
  }

  displayName();
}

// Module pattern

local();
