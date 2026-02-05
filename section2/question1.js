
// here i will use async and await because fetch the data.. 
// because of data comming from server can take time thats why i use async and await
async function getUsers(cityName) {
  if (typeof cityName !== "string") {
    throw new Error("City name must be a string");
  }

  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const users = await response.json();

  return users
    .filter(user => user.address?.city === cityName)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(user => ({
      name: user.name,
      email: user.email
    }));
}

getUsers("McKenziehaven")
  .then(console.log)
  .catch(console.error);
