const makeIdFunc = () => {
  let id = 0;
  return () => {
    id++
    return id;
  }
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  return (guess) => {
    if (attempts === 3) {
      return "Account locked";
    } else if (guess === correctPassword) {
      return true;
    }
    attempts++;
    return false;
  }
};

const makeMultiplier = (multiplier) => {
  return (nums) => {
    return nums.map(num => num * multiplier);
  }
};

const makeFilterByLength = (length) => {
  return (strings) => {
    return strings.filter(string => string.length <= length);
  }
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade <= 100 && grade >= 0) {
        grades.push(grade);
        return true;
      }
      return false
    },
    getAverage() {
      if (grades.length === 0) {
        return 0;
      }
      return grades.reduce((acc, curr) => acc + curr, 0) / grades.length;
    }
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length
    },
    removeItem(item) {
      if (items.includes(item)) {
        items.splice(items.indexOf(item), 1);
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
        return true;
      } else {
        console.log(`${item} not found.`)
        return false;
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};