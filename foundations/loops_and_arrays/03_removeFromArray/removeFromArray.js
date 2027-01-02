const removeFromArray = function(array, ...targetValues) {
    const newArray = array.filter((value) => {
        return !targetValues.includes(value);
    });
    return newArray;
};

// Do not edit below this line
module.exports = removeFromArray;
