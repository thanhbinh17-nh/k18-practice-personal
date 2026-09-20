const persons = {
  address: {
    street: "Nguyễn Hữu Thọ",
    city: "Đà Nẵng",
    country: "Việt Nam",
  },
};

const {address: { street, city, country }} = persons;
console.log(`Street: ${street}`);