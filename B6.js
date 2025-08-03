function createUser(name, age = 18, role = "user"){
    return {
        name: name,
        age: age,
        role: role
    }
}
console.log(createUser("Ngo Quang Anh", 20, "Student"));