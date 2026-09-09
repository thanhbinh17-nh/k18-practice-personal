export {};
const user: { name?: string } = {
  //
};

const { name = "Guest" } = user;
console.log(`Name: ${name}`);
