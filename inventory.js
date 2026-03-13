/**
 * @param {number[]} inventory
 * @return {void} Modify inventory in-place.
 */
//@param is used to specify the type of the parameter, in this case, an array of numbers.
//@return is used to specify the return type of the function, in this case, void,
// which means the function does not return anything and modifies the input array in-place.
function duplicateZeros(inventory) {
    //Because the inventory array has a fixed length, adding an extra zero will push
    //all other elements to the right, the last elements will be lost.
    //To prevent losing an element, the number of zeros to be duplicated must be counted first.
    let zeros = 0;
    // acts as a counter for the number of zeros to be be duplicated.
    let length = inventory.length - 1;
    // -1 shifts the index to the last element of the array to the right

    for (let i = 0; i <= length - zeros; i++) {
        //this iterates through the inventory array until it reaches the last element.
        if (inventory[i] === 0) {
            // Special case: if a zero is at the very edge and can't be duplicated
            if (i === length - zeros) {
                // If the last element is a zero and we can't duplicate it, we just set it to zero and break
                inventory[length] = 0;
                length -= 1;
                break;
            }
            zeros++;
        }
    }

    //Now that the number of zeros is known and the place of the last element is determined
    // the array can be modified in reverse order to avoid overwriting elements before they are processed.
    let last = length - zeros;
    //Last tells us the index of the last element 
    for (let i = last; i >= 0; i--) {
        // >-- iterates backwards through the inventory array starting from the last element that can be duplicated
        if (inventory[i] === 0) {
            inventory[i + zeros] = 0;
            //i + zeros moves the zero to its new position after duplication.
            zeros--;
            //indicates that one zero has been duplicated, so the count of zeros to be duplicated is decreased by one.
            inventory[i + zeros] = 0;
            //This line duplicates the zero by setting the next position to zero as well.
        } else {
            inventory[i + zeros] = inventory[i];
            //If the current element is not zero, it is moved to its new position after accounting for the duplicated zeros.
        }
    }
}

// --- NORMAL TEST CASES ---

// 1. Multiple zeros test
let inventory1 = [4, 0, 1, 3, 0, 2, 5, 0];
duplicateZeros(inventory1);
console.log(inventory1); // Expected Output: [4, 0, 0, 1, 3, 0, 0, 2]

// 2. Consecutive zeros test
let inventory2 = [1, 0, 0, 2];
duplicateZeros(inventory2);
console.log(inventory2); // Expected Output: [1, 0, 0, 0]

// 3. Mid-array zero test
let inventory3 = [8, 4, 0, 9];
duplicateZeros(inventory3);
console.log(inventory3); // Expected Output: [8, 4, 0, 0]


// --- EDGE TEST CASES ---

// 4. No zeros test
let inventory4 = [1, 2, 3];
duplicateZeros(inventory4);
console.log(inventory4); // Expected Output: [1, 2, 3]

// 5. All zeros test
let inventory5 = [0, 0, 0];
duplicateZeros(inventory5);
console.log(inventory5); // Expected Output: [0, 0, 0]

// 6. Boundary zero test (no room to duplicate)
let inventory6 = [1, 2, 0];
duplicateZeros(inventory6);
console.log(inventory6); // Expected Output: [1, 2, 0]