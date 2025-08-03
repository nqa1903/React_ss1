const response = {
    data: {
        id: 1,
        title: "Destructuting in Javascript",
        author: {
            name: "Dev",
            email: "Dev@gmail.com",
        },
    },
};
function extractData({data}){
    const {title, author} = data;
    const {name: authorName, email: authorEmail} = author;
    console.log('Title: ', title);
    console.log('Author: ', author);
    console.log('authorName: ', authorName);
    console.log('authorEmail: ', authorEmail);
}
extractData(response);