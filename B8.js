const insertArray = (arr1, arr2, position) => {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        console.log("Tham số phải là mảng");
        return;
    }
    if (typeof position !== "number" || position < 0 || position > arr1.length) {
        console.log("Vị trí không hợp lệ");
        return;
    }
    const result = [...arr1.slice(0, position), ...arr2, ...arr1.slice(position)];
    console.log(result);
};
insertArray([1, 2, 3, 4], [9, 8], 2); 
insertArray([1, 2, 3, 4], [9, 8], 10);
insertArray("abc", [9, 8], 2);
