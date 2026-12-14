import { faker } from '@faker-js/faker/locale/en_AU';
// npm install @faker-js/faker 
// https://fakerjs.dev/api/

export function generateUserData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    Day: faker.number.int({ min: 1, max: 31 }).toString(),
    Month: faker.number.int({ min: 1, max: 12 }).toString(),
    Year: faker.number.int({ min: 1990, max: 2010 }).toString(),

    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    mobileNumber: '04' + faker.phone.number().replace(/\D/g, '').slice(-9) // Generate a 10-digit mobile number starting with '04'
    };
};